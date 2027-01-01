/**
 * Artikel - Pembaca Markdown Statis
 * Murni Vanilla JS tanpa pustaka eksternal.
 * Palet warna: #215d3e & #0a2e27
 */

(function () {
  'use strict';

  // State Aplikasi
  const state = {
    items: [],
    currentArticle: null,
    routeVersion: 0,
    tocItems: [],
    siteConfig: {
      siteTitle: 'Artikel',
      siteDescription: ''
    }
  };

  // Elemen DOM
  const dom = {
    articleWrapper: document.getElementById('article-wrapper'),
    articleHeader: document.getElementById('article-header'),
    articleCategory: document.getElementById('article-category'),
    articleTitle: document.getElementById('article-title'),
    articleDescription: document.getElementById('article-description'),
    dateValue: document.getElementById('date-value'),
    authorValue: document.getElementById('author-value'),
    readingTimeValue: document.getElementById('reading-time-value'),
    articleTags: document.getElementById('article-tags'),
    tableOfContents: document.getElementById('table-of-contents'),
    tocList: document.getElementById('toc-list'),
    markdownBody: document.getElementById('markdown-body'),
    articleFooter: document.getElementById('article-footer'),
    navPrev: document.getElementById('nav-prev-container'),
    navNext: document.getElementById('nav-next-container'),
    toast: document.getElementById('toast'),
    landingView: document.getElementById('landing-view'),
    appLayout: document.querySelector('.app-layout'),
    categoryToggle: document.getElementById('category-toggle'),
    categoryMenu: document.getElementById('category-menu')
  };

  // =========================================================================
  // Utilitas & Helper
  // =========================================================================

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  }

  function showToast(message = 'Teks disalin ke papan klip!') {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(dom.toast._timer);
    dom.toast._timer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2200);
  }

  /**
   * Menyelaraskan URL aset gambar relatif
   * Mendukung gambar dari direktori docs/assets/
   */
  function isSafeUrl(url, allowDataImage = false) {
    const value = String(url || '').trim();
    if (!value) return false;
    if (/^(https?:|mailto:|tel:|\/\/)/i.test(value)) return true;
    if (allowDataImage && /^data:image\/(?:png|jpeg|gif|webp);/i.test(value)) return true;
    // Skema lain seperti javascript:, vbscript:, dan file: tidak diizinkan.
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return false;
    return true;
  }

  function resolveAssetUrl(url) {
    if (!url) return '';
    const clean = url.trim();
    if (/^(https?:|data:|\/\/)/i.test(clean)) {
      return clean;
    }
    // Jika gambar merujuk ke assets/... atau ./assets/...
    if (clean.startsWith('assets/')) {
      return 'docs/' + clean;
    }
    if (clean.startsWith('./assets/')) {
      return 'docs/' + clean.slice(2);
    }
    // Jika sudah docs/assets/...
    if (clean.startsWith('docs/assets/')) {
      return clean;
    }
    if (clean.startsWith('./docs/assets/')) {
      return clean.slice(2);
    }
    // Jika hanya nama file (misal logo.svg)
    if (!clean.includes('/')) {
      return 'docs/assets/' + clean;
    }
    // Jika relatif ./
    if (clean.startsWith('./')) {
      return clean.slice(2);
    }
    return clean;
  }

  // =========================================================================
  // Parser Frontmatter (YAML-like)
  // =========================================================================

  function parseFrontmatter(rawText) {
    const trimmed = rawText.trimStart();
    if (!trimmed.startsWith('---')) {
      return { meta: {}, content: rawText };
    }

    const match = trimmed.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) {
      return { meta: {}, content: rawText };
    }

    const yamlBlock = match[1];
    const content = match[2];
    const meta = {};

    const lines = yamlBlock.split(/\r?\n/);
    let currentKey = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim() || line.trim().startsWith('#')) continue;

      // Cek list multiline: "  - nilai"
      if (/^\s*-\s+/.test(line) && currentKey) {
        const val = line.replace(/^\s*-\s+/, '').trim().replace(/^['"]|['"]$/g, '');
        if (!Array.isArray(meta[currentKey])) {
          meta[currentKey] = [];
        }
        meta[currentKey].push(val);
        continue;
      }

      const colonIdx = line.indexOf(':');
      if (colonIdx !== -1) {
        const key = line.slice(0, colonIdx).trim();
        let value = line.slice(colonIdx + 1).trim();
        currentKey = key;

        // Cek inline array: [a, b, c]
        if (value.startsWith('[') && value.endsWith(']')) {
          const items = value
            .slice(1, -1)
            .split(',')
            .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
            .filter(Boolean);
          meta[key] = items;
        } else if (value === '') {
          meta[key] = [];
        } else {
          // Bersihkan tanda petik
          value = value.replace(/^['"]|['"]$/g, '');
          meta[key] = value;
        }
      }
    }

    // Normalisasi tags jika berbentuk string koma
    if (typeof meta.tags === 'string') {
      meta.tags = meta.tags.split(',').map(t => t.trim()).filter(Boolean);
    }

    return { meta, content };
  }

  // =========================================================================
  // Parser Markdown Ringan Tanpa Framework
  // =========================================================================

  // Deteksi teks Arab dominan agar paragraf campuran tidak dipaksa menjadi RTL.
  function getTextDirectionAttributes(value) {
    const arabicCount = (String(value || '').match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) || []).length;
    const latinCount = (String(value || '').match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
    if (arabicCount >= 2 && arabicCount >= latinCount) {
      return ' lang="ar" dir="rtl" class="arabic-text"';
    }
    return '';
  }

  function parseMarkdown(text) {
    state.tocItems = [];
    const codeBlocks = [];
    const tables = [];

    // 1. Ekstrak Fenced Code Blocks (```lang ... ```)
    let processed = text.replace(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g, (match, lang, code) => {
      const id = codeBlocks.length;
      const cleanLang = (lang || 'code').toLowerCase().trim();
      codeBlocks.push({ lang: cleanLang, code: code.replace(/\r?\n$/, '') });
      return `%%CODEBLOCK_${id}%%`;
    });

    // 2. Ekstrak Tabel Markdown
    // Deteksi baris yang berisi tanda pipa (|)
    const lines = processed.split(/\r?\n/);
    const newLines = [];
    let inTable = false;
    let tableLines = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isTableRow = /^\|(.+)\|$/.test(line.trim());

      if (isTableRow) {
        inTable = true;
        tableLines.push(line.trim());
      } else {
        if (inTable) {
          if (tableLines.length >= 2) {
            const id = tables.length;
            tables.push(parseTable(tableLines));
            newLines.push(`%%TABLE_${id}%%`);
          } else {
            newLines.push(...tableLines);
          }
          inTable = false;
          tableLines = [];
        }
        newLines.push(line);
      }
    }

    if (inTable) {
      if (tableLines.length >= 2) {
        const id = tables.length;
        tables.push(parseTable(tableLines));
        newLines.push(`%%TABLE_${id}%%`);
      } else {
        newLines.push(...tableLines);
      }
    }

    processed = newLines.join('\n');

    // 3. Proses Baris Demi Baris untuk Blok (Headings, Quotes, Lists, HR)
    const blocks = [];
    const docLines = processed.split(/\r?\n/);
    let currentBlock = [];
    let currentType = null; // 'p', 'ul', 'ol', 'blockquote'

    function flushBlock() {
      if (!currentBlock.length) return;

      if (currentType === 'blockquote') {
        const quoteContent = currentBlock.map(l => l.replace(/^>\s?/, '')).join('\n');
        const isArabicQuote = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(quoteContent);
        const quoteClass = isArabicQuote ? ' class="arabic-quote" lang="ar" dir="rtl"' : '';
        blocks.push(`<blockquote${quoteClass}>${parseInline(quoteContent).split('\n\n').map(p => `<p>${p.trim()}</p>`).join('')}</blockquote>`);
      } else if (currentType === 'ul' || currentType === 'task-list') {
        const isTask = currentType === 'task-list';
        const listItems = currentBlock.map(item => {
          if (isTask && item.isTask) {
            const directionAttrs = getTextDirectionAttributes(item.text);
            return `<li class="task-list-item"><input type="checkbox" class="task-checkbox" ${item.checked ? 'checked' : ''} disabled> <span${directionAttrs}>${parseInline(item.text)}</span></li>`;
          }
          const itemText = item.text || item;
          const directionAttrs = getTextDirectionAttributes(itemText);
          return `<li><span${directionAttrs}>${parseInline(itemText)}</span></li>`;
        }).join('');
        blocks.push(`<ul class="${isTask ? 'task-list' : ''}">${listItems}</ul>`);
      } else if (currentType === 'ol') {
        const listItems = currentBlock.map(item => {
          const directionAttrs = getTextDirectionAttributes(item);
          return `<li><span${directionAttrs}>${parseInline(item)}</span></li>`;
        }).join('');
        blocks.push(`<ol>${listItems}</ol>`);
      } else if (currentType === 'p') {
        const textBlock = currentBlock.join('\n').trim();
        if (textBlock) {
          const directionAttrs = getTextDirectionAttributes(textBlock);
          blocks.push(`<p${directionAttrs}>${parseInline(textBlock)}</p>`);
        }
      }

      currentBlock = [];
      currentType = null;
    }

    for (let i = 0; i < docLines.length; i++) {
      const line = docLines[i];
      const trimmed = line.trim();

      // Placeholder Token (Code block atau Table)
      if (/^%%CODEBLOCK_\d+%%$/.test(trimmed) || /^%%TABLE_\d+%%$/.test(trimmed)) {
        flushBlock();
        blocks.push(trimmed);
        continue;
      }

      // Baris Kosong -> Pemisah Paragraf
      if (trimmed === '') {
        flushBlock();
        continue;
      }

      // Horizontal Rule
      if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) {
        flushBlock();
        blocks.push('<hr>');
        continue;
      }

      // Headings: # hingga ######
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        flushBlock();
        const level = headingMatch[1].length;
        const text = headingMatch[2].trim();
        const id = slugify(text);

        // Simpan untuk Daftar Isi (TOC)
        if (level === 2 || level === 3) {
          state.tocItems.push({ level, text, id });
        }

        blocks.push(`<h${level} id="${id}">${parseInline(text)} <a href="#${id}" class="heading-anchor" aria-hidden="true" title="Tautan langsung">#</a></h${level}>`);
        continue;
      }

      // Blockquotes
      if (/^>\s?/.test(line)) {
        if (currentType !== 'blockquote') {
          flushBlock();
          currentType = 'blockquote';
        }
        currentBlock.push(line);
        continue;
      }

      // Task List: - [ ] atau - [x]
      const taskMatch = line.match(/^\s*[-*+]\s+\[([ xX])\]\s+(.+)$/);
      if (taskMatch) {
        if (currentType !== 'task-list' && currentType !== 'ul') {
          flushBlock();
          currentType = 'task-list';
        }
        currentBlock.push({
          isTask: true,
          checked: taskMatch[1].toLowerCase() === 'x',
          text: taskMatch[2]
        });
        continue;
      }

      // Unordered List: -, *, +
      const ulMatch = line.match(/^\s*[-*+]\s+(.+)$/);
      if (ulMatch) {
        if (currentType !== 'ul' && currentType !== 'task-list') {
          flushBlock();
          currentType = 'ul';
        }
        currentBlock.push({ isTask: false, text: ulMatch[1] });
        continue;
      }

      // Ordered List: 1. , 2.
      const olMatch = line.match(/^\s*\d+\.\s+(.+)$/);
      if (olMatch) {
        if (currentType !== 'ol') {
          flushBlock();
          currentType = 'ol';
        }
        currentBlock.push(olMatch[1]);
        continue;
      }

      // Paragraf biasa
      if (currentType !== 'p') {
        flushBlock();
        currentType = 'p';
      }
      currentBlock.push(line);
    }

    flushBlock();

    // 4. Gabungkan HTML dan Kembalikan Token
    let html = blocks.join('\n');

    // Kembalikan Code Blocks
    html = html.replace(/%%CODEBLOCK_(\d+)%%/g, (m, id) => {
      const block = codeBlocks[Number(id)];
      if (!block) return '';
      const safeCode = escapeHtml(block.code);
      return `
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span>${escapeHtml(block.lang)}</span>
            <button class="copy-code-button" type="button" data-code="${encodeURIComponent(block.code)}">Salin Kode</button>
          </div>
          <pre><code class="language-${escapeHtml(block.lang)}">${safeCode}</code></pre>
        </div>
      `;
    });

    // Kembalikan Tabel
    html = html.replace(/%%TABLE_(\d+)%%/g, (m, id) => {
      return tables[Number(id)] || '';
    });

    return html;
  }

  /**
   * Parser Inline Markdown (Bold, Italic, Link, Inline Code, Gambar)
   */
  function parseInline(text) {
    if (!text) return '';

    // Amankan inline code terlebih dahulu agar isinya tidak terformat
    const inlineCodes = [];
    let str = text.replace(/`([^`]+)`/g, (m, code) => {
      const id = inlineCodes.length;
      inlineCodes.push('<code>' + escapeHtml(code) + '</code>');
      return '%%INLINECODE_' + id + '%%';
    });

    // Escape HTML mentah. Parser hanya mengizinkan elemen HTML yang dibangunnya sendiri.
    // Inline code sudah dipisahkan sehingga karakter < dan > di dalamnya tetap tampil benar.
    str = str.replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Gambar: ![alt](url)
    str = str.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, url) => {
      const cleanUrl = resolveAssetUrl(url);
      const safeAlt = escapeHtml(alt);
      if (!isSafeUrl(cleanUrl, true)) return safeAlt;
      return `<figure><img src="${escapeHtml(cleanUrl)}" alt="${safeAlt}" loading="lazy"><figcaption>${safeAlt}</figcaption></figure>`;
    });

    // Tautan: [label](url)
    str = str.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, url) => {
      const cleanUrl = url.trim();
      const safeLabel = parseInline(label);
      if (!isSafeUrl(cleanUrl)) return safeLabel;
      // Jika merujuk ke dokumen .md lokal, arahkan ke hash router
      if (/\.md($|#)/i.test(cleanUrl) && !/^(https?:|\/\/)/i.test(cleanUrl)) {
        const hashTarget = cleanUrl.replace(/^docs\//, '').replace(/\.md$/, '');
        return `<a href="#${escapeHtml(hashTarget)}">${safeLabel}</a>`;
      }
      const isExternal = /^(https?:|\/\/)/i.test(cleanUrl);
      return `<a href="${escapeHtml(cleanUrl)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>${safeLabel}</a>`;
    });

    // Tebal & Miring
    str = str.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    str = str.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    str = str.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    str = str.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    str = str.replace(/_([^_]+)_/g, '<em>$1</em>');
    str = str.replace(/~~([^~]+)~~/g, '<del>$1</del>');

    // Kembalikan inline code
    str = str.replace(/%%INLINECODE_(\d+)%%/g, (m, id) => {
      return inlineCodes[Number(id)] || '';
    });

    return str;
  }

  /**
   * Parser Tabel Markdown
   */
  function parseTable(lines) {
    if (lines.length < 2) return '';

    const headerCells = lines[0]
      .replace(/^\||\|$/g, '')
      .split('|')
      .map(c => c.trim());

    const alignCells = lines[1]
      .replace(/^\||\|$/g, '')
      .split('|')
      .map(c => c.trim());

    const alignments = alignCells.map(c => {
      const left = c.startsWith(':');
      const right = c.endsWith(':');
      if (left && right) return 'center';
      if (right) return 'right';
      return 'left';
    });

    let thead = '<thead><tr>';
    headerCells.forEach((cell, idx) => {
      const align = alignments[idx] || 'left';
      const directionAttrs = getTextDirectionAttributes(cell);
      const textAlign = directionAttrs ? 'right' : align;
      thead += `<th${directionAttrs} style="text-align: ${textAlign}">${parseInline(cell)}</th>`;
    });
    thead += '</tr></thead>';

    let tbody = '<tbody>';
    for (let r = 2; r < lines.length; r++) {
      const rowLine = lines[r].trim();
      if (!rowLine) continue;
      const cells = rowLine.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      tbody += '<tr>';
      headerCells.forEach((_, idx) => {
        const cell = cells[idx] !== undefined ? cells[idx] : '';
        const align = alignments[idx] || 'left';
        const directionAttrs = getTextDirectionAttributes(cell);
        const textAlign = directionAttrs ? 'right' : align;
        tbody += `<td${directionAttrs} style="text-align: ${textAlign}">${parseInline(cell)}</td>`;
      });
      tbody += '</tr>';
    }
    tbody += '</tbody>';

    return `<div class="table-responsive-wrapper"><table>${thead}${tbody}</table></div>`;
  }

  // =========================================================================
  // Manajemen Data & Navigasi Artikel
  // =========================================================================

  async function loadIndexData() {
    try {
      // Muat katalog relatif agar halaman tetap berjalan di subpath hosting.
      const indexPath = document.body.dataset.index || 'articles/index.json';
      const res = await fetch(indexPath.replace(/^\/+/, ''));
      if (!res.ok) {
        throw new Error(`Gagal membaca articles/index.json (${res.status} ${res.statusText})`);
      }
      const data = await res.json();
      state.items = data.items || data.articles || [];
      state.siteConfig = {
        siteTitle: data.siteTitle || 'Artikel',
        siteDescription: data.siteDescription || ''
      };

      renderCategoryMenu();
      handleRoute();
    } catch (err) {
      console.error(err);
      if (dom.landingView) dom.landingView.classList.add('hidden');
      if (dom.appLayout) dom.appLayout.classList.remove('hidden');
      renderError(`Gagal Menginisialisasi Dokumen`, `Tidak dapat memuat berkas index artikel: ${err.message}. Pastikan berkas articles/index.json tersedia.`);
    }
  }

  function normalizeCategories(value) {
    const values = Array.isArray(value) ? value : [value];
    return [...new Set(values
      .map(item => String(item || '').trim())
      .filter(Boolean))];
  }

  function getArticleCategories(article) {
    return normalizeCategories(article.categories || article.category || 'Umum');
  }

  function getTypeLabel(item) {
    const labels = { article: 'Artikel', book: 'Buku', manuscript: 'Naskah' };
    return labels[item.type || 'article'] || 'Artikel';
  }

  function renderTypePage(type) {
    const labels = { article: 'Artikel', book: 'Buku', manuscript: 'Naskah' };
    const label = labels[type] || 'Konten';
    const items = state.items.filter(item => (item.type || 'article') === type);
    const content = `
      <section class="landing-page-heading">
        <p class="eyebrow">JENIS KONTEN</p><h1>${label}</h1>
        <p>${items.length} ${label.toLowerCase()}.</p>
        <a class="text-link" href="#beranda">← Kembali ke beranda</a>
      </section>
      <div class="article-preview-list">${items.map(item => articleLink(item)).join('') || '<p>Belum ada konten dalam bagian ini.</p>'}</div>
      <footer class="site-footer">Artikel · Ruang baca dan dokumentasi.</footer>`;
    showLanding(content, label);
  }

  function getCategories() {
    const categories = new Map();
    state.items.forEach(article => {
      getArticleCategories(article).forEach(name => {
        if (!categories.has(name)) categories.set(name, new Set());
        categories.get(name).add(article.id);
      });
    });
    return [...categories.entries()]
      .map(([name, articleIds]) => [name, articleIds.size])
      .sort((a, b) => a[0].localeCompare(b[0], 'id'));
  }

  function renderCategoryMenu() {
    if (!dom.categoryMenu) return;
    const categories = getCategories();
    dom.categoryMenu.innerHTML = categories.map(([name, count]) => `
      <a href="#kategori/${encodeURIComponent(name)}" class="category-menu-item">
        <span>${escapeHtml(name)}</span><small>${count}</small>
      </a>`).join('') || '<span class="category-menu-empty">Belum ada kategori</span>';
  }

  function articleLink(article, compact = false) {
    return `
      <a class="article-preview-link${compact ? ' compact' : ''}" href="#${escapeHtml(article.id)}">
        <span class="article-preview-section">${escapeHtml(getTypeLabel(article))} · ${escapeHtml(getArticleCategories(article).join(' · '))}</span>
        <strong>${escapeHtml(article.title)}</strong>
        ${article.description ? `<span class="article-preview-description">${escapeHtml(article.description)}</span>` : ''}
        <span class="article-preview-date">${escapeHtml(article.date || '')}</span>
      </a>`;
  }

  function playPageTransition(element) {
    if (!element) return;
    element.classList.remove('page-transition-enter');
    // Memaksa browser memulai ulang animasi saat elemen dipakai kembali.
    void element.offsetWidth;
    element.classList.add('page-transition-enter');
  }

  function showLanding(content, title = 'Artikel') {
    document.title = title + ' - Artikel';
    if (dom.appLayout) dom.appLayout.classList.add('hidden');
    if (dom.landingView) {
      dom.landingView.classList.remove('hidden');
      dom.landingView.innerHTML = content;
      playPageTransition(dom.landingView);
    }
    closeCategoryMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHomePage() {
    const categories = getCategories();
    const types = [
      ['article', 'Artikel'],
      ['book', 'Buku'],
      ['manuscript', 'Naskah']
    ];
    const content = `
      <section class="landing-hero">
        <h1>Gagasan, pengetahuan, dan naskah dalam satu ruang.</h1>
        <p class="hero-description">Kumpulan artikel, buku, dan naskah yang disusun agar mudah ditelusuri dan nyaman dibaca.</p>
      </section>
      <section class="browse-section home-types-section">
        <div class="section-heading"><h2>Jelajahi</h2></div>
        <div class="content-type-index">${types.map(([type, label]) => {
          const count = state.items.filter(item => (item.type || 'article') === type).length;
          return `<a href="#jenis/${type}"><span>${label}</span><small>${count}</small></a>`;
        }).join('')}</div>
      </section>
      <section class="browse-section home-categories-section">
        <div class="section-heading"><h2>Kategori</h2></div>
        <div class="category-index">${categories.map(([name]) => `<a href="#kategori/${encodeURIComponent(name)}"><span>${escapeHtml(name)}</span><span aria-hidden="true">→</span></a>`).join('')}</div>
      </section>
      <section class="home-articles-section">
        <div class="section-heading"><h2>Semua Konten</h2></div>
        <nav class="home-article-list" aria-label="Semua konten">
          ${[...state.items].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(item => `<a class="home-article-link" href="#${escapeHtml(item.id)}"><span class="home-item-type">${escapeHtml(getTypeLabel(item))}</span>${escapeHtml(item.title)}</a>`).join('') || '<p>Belum ada konten.</p>'}
        </nav>
      </section>
      <footer class="site-footer">Artikel.</footer>`;
    showLanding(content, 'Beranda');
  }

  function renderCategoryPage(category) {
    const articles = state.items.filter(a =>
      getArticleCategories(a).some(name => name.toLowerCase() === category.toLowerCase())
    );
    const content = `
      <section class="landing-page-heading">
        <p class="eyebrow">KATEGORI</p><h1>${escapeHtml(category)}</h1>
        <p>${articles.length} konten dalam kategori ini.</p>
        <a class="text-link" href="#beranda">← Kembali ke beranda</a>
      </section>
      <div class="article-preview-list">${articles.map(a => articleLink(a)).join('') || '<p>Belum ada artikel dalam kategori ini.</p>'}</div>
      <footer class="site-footer">Artikel · Ruang baca dan dokumentasi.</footer>`;
    showLanding(content, category);
  }

  function renderAboutPage() {
    showLanding(`
      <section class="landing-page-heading">
        <p class="eyebrow">TENTANG</p><h1>Tentang Artikel</h1>
        <p>Situs ini menghimpun artikel, buku, dan naskah. Kategori digunakan lintas jenis konten agar setiap materi dapat ditemukan melalui beberapa topik yang relevan.</p>
        <a class="text-link" href="#beranda">← Kembali ke beranda</a>
      </section>
      <footer class="site-footer">Artikel · Ruang baca dan dokumentasi.</footer>`, 'Tentang');
  }

  function closeCategoryMenu() {
    if (!dom.categoryMenu || !dom.categoryToggle) return;
    dom.categoryMenu.classList.add('hidden');
    dom.categoryToggle.setAttribute('aria-expanded', 'false');
  }

  function setupCategoryMenu() {
    if (!dom.categoryToggle || !dom.categoryMenu) return;
    dom.categoryToggle.addEventListener('click', () => {
      const open = dom.categoryMenu.classList.toggle('hidden') === false;
      dom.categoryToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.nav-dropdown')) closeCategoryMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeCategoryMenu();
    });
  }

  async function loadArticleById(id, routeVersion) {
    let article = state.items.find(a => a.id === id);
    
    // Fallback: pencarian berdasarkan file name atau id
    if (!article) {
      article = state.items.find(a => {
        if (!a.file) return false;
        const f = a.file.replace(/^docs\//, '').replace(/\.md$/, '');
        return f === id || a.file === id;
      });
    }

    if (!article) {
      if (dom.landingView) dom.landingView.classList.add('hidden');
      if (dom.appLayout) dom.appLayout.classList.remove('hidden');
      renderError('Konten Tidak Ditemukan', `Tidak ada konten dengan ID atau jalur "${id}" dalam articles/index.json.`);
      return;
    }

    if (dom.landingView) dom.landingView.classList.add('hidden');
    if (dom.appLayout) {
      dom.appLayout.classList.remove('hidden');
      playPageTransition(dom.articleWrapper);
    }
    state.currentArticle = article;

    // Tampilkan skeleton/loading
    if (dom.markdownBody) {
      dom.markdownBody.innerHTML = `
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Memuat ${escapeHtml(article.title)}...</p>
        </div>
      `;
    }

    try {
      // Relative fetch: 'docs/panduan-memulai.md' tanpa slash di awal
      let meta = {};
      let content = '';

      if (article.type === 'book') {
        const chapterParts = [];
        for (const chapter of (article.chapters || [])) {
          const filePath = String(chapter.file || '').replace(/^\/+/, '');
          if (!filePath) continue;
          const res = await fetch(filePath);
          if (!res.ok) throw new Error(`Gagal mengambil berkas ${filePath} (${res.status} ${res.statusText})`);
          const rawMarkdown = await res.text();
          const parsed = parseFrontmatter(rawMarkdown);
          chapterParts.push(`## ${chapter.title}${chapter.arabicTitle ? `\n\n*${chapter.arabicTitle}*` : ''}\n\n${parsed.content.trim()}`);
        }
        if (routeVersion !== state.routeVersion) return;
        content = chapterParts.join('\n\n---\n\n');
      } else {
        const filePath = String(article.file || '').replace(/^\/+/, '');
        const res = await fetch(filePath);
        if (!res.ok) throw new Error(`Gagal mengambil berkas ${filePath} (${res.status} ${res.statusText})`);
        const rawMarkdown = await res.text();
        if (routeVersion !== state.routeVersion) return;
        const parsed = parseFrontmatter(rawMarkdown);
        meta = parsed.meta;
        content = parsed.content;
      }

      // Gabungkan metadata dari frontmatter dengan metadata index.json
      const mergedMeta = {
        title: meta.title || article.title,
        date: meta.date || article.date,
        author: meta.author || article.author || 'Penulis',
        categories: normalizeCategories(article.categories || meta.categories || meta.category || article.category || 'Tutorial'),
        section: getTypeLabel(article),
        description: meta.description || article.description || '',
        tags: meta.tags || article.tags || []
      };

      // Estimasi Waktu Baca
      const wordCount = content.trim().split(/\s+/).length;
      const readingMinutes = Math.max(1, Math.ceil(wordCount / 180));

      renderArticleView(mergedMeta, content, readingMinutes);
    } catch (err) {
      if (routeVersion !== state.routeVersion) return;
      console.error(err);
      renderError('Gagal Memuat Berkas', `Terjadi kesalahan saat memuat ${getTypeLabel(article).toLowerCase()} "${article.title}": ${err.message}.`);
    }
  }

  function renderArticleView(meta, markdownContent, readingMinutes) {
    // 1. Update Title Dokumen Browser
    document.title = `${meta.title} - ${state.siteConfig.siteTitle}`;

    // 2. Render Header & Frontmatter Card
    if (dom.articleHeader) {
      dom.articleHeader.classList.remove('hidden');
      dom.articleTitle.textContent = meta.title;
      const categoryLabels = normalizeCategories(meta.categories);
      dom.articleCategory.textContent = [meta.section, ...categoryLabels].filter(Boolean).join(' · ');
      
      if (meta.description) {
        dom.articleDescription.textContent = meta.description;
        dom.articleDescription.classList.remove('hidden');
      } else {
        dom.articleDescription.classList.add('hidden');
      }

      dom.dateValue.textContent = meta.date || '-';
      dom.authorValue.textContent = meta.author || '-';
      dom.readingTimeValue.textContent = `${readingMinutes} mnt baca`;

      // Render Tags
      if (Array.isArray(meta.tags) && meta.tags.length) {
        dom.articleTags.innerHTML = meta.tags
          .map(tag => `<span class="tag-badge">#${escapeHtml(tag)}</span>`)
          .join('');
        dom.articleTags.classList.remove('hidden');
      } else {
        dom.articleTags.classList.add('hidden');
      }
    }

    // 3. Render Markdown Body
    const renderedHtml = parseMarkdown(markdownContent);
    dom.markdownBody.innerHTML = renderedHtml;

    // 4. Render Table of Contents jika ada H2/H3
    if (dom.tableOfContents && dom.tocList) {
      if (state.tocItems.length >= 2) {
        dom.tocList.innerHTML = state.tocItems
          .map(item => `
            <li class="toc-level-${item.level}">
              <a href="#${escapeHtml(item.id)}" class="toc-link">${escapeHtml(item.text)}</a>
            </li>
          `)
          .join('');
        dom.tableOfContents.classList.remove('hidden');
      } else {
        dom.tableOfContents.classList.add('hidden');
      }
    }

    // 5. Render Next / Previous Navigation
    renderArticleFooterNav();

    // 6. Pasang Event Listener Salin Kode
    attachCodeCopyListeners();

    // Scroll ke atas
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderArticleFooterNav() {
    if (!dom.articleFooter) return;
    const currentType = state.currentArticle.type || 'article';
    const siblings = state.items.filter(item => (item.type || 'article') === currentType);
    const currentIndex = siblings.findIndex(item => item.id === state.currentArticle.id);

    const prevArticle = currentIndex > 0 ? siblings[currentIndex - 1] : null;
    const nextArticle = currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;

    if (!prevArticle && !nextArticle) {
      dom.articleFooter.classList.add('hidden');
      return;
    }

    dom.articleFooter.classList.remove('hidden');

    if (prevArticle) {
      dom.navPrev.innerHTML = `
        <a href="#${escapeHtml(prevArticle.id)}" class="article-nav-card">
          <span class="article-nav-label">&larr; Sebelumnya</span>
          <span class="article-nav-title">${escapeHtml(prevArticle.title)}</span>
        </a>
      `;
    } else {
      dom.navPrev.innerHTML = '';
    }

    if (nextArticle) {
      dom.navNext.innerHTML = `
        <a href="#${escapeHtml(nextArticle.id)}" class="article-nav-card" style="text-align: right;">
          <span class="article-nav-label">Selanjutnya &rarr;</span>
          <span class="article-nav-title">${escapeHtml(nextArticle.title)}</span>
        </a>
      `;
    } else {
      dom.navNext.innerHTML = '';
    }
  }

  function renderError(title, message) {
    if (dom.articleHeader) dom.articleHeader.classList.add('hidden');
    if (dom.tableOfContents) dom.tableOfContents.classList.add('hidden');
    if (dom.articleFooter) dom.articleFooter.classList.add('hidden');

    if (dom.markdownBody) {
      dom.markdownBody.innerHTML = `
        <div class="error-state">
          <div class="error-title">${escapeHtml(title)}</div>
          <p>${escapeHtml(message)}</p>
        </div>
      `;
    }
  }

  // =========================================================================
  // Interaksi & Event Listeners
  // =========================================================================

  function attachCodeCopyListeners() {
    const copyButtons = dom.markdownBody.querySelectorAll('.copy-code-button');
    copyButtons.forEach(btn => {
      btn.addEventListener('click', async () => {
        const rawCode = decodeURIComponent(btn.getAttribute('data-code') || '');
        try {
          let copied = false;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
              await navigator.clipboard.writeText(rawCode);
              copied = true;
            } catch (clipboardError) {
              // Coba fallback manual jika Clipboard API ditolak browser.
            }
          }

          if (!copied) {
            const textarea = document.createElement('textarea');
            textarea.value = rawCode;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            try {
              textarea.select();
              copied = document.execCommand('copy');
            } finally {
              document.body.removeChild(textarea);
            }
          }

          if (!copied) throw new Error('Browser menolak penyalinan otomatis.');

          btn.textContent = 'Disalin!';
          btn.classList.add('copied');
          showToast('Kode berhasil disalin ke papan klip');

          setTimeout(() => {
            btn.textContent = 'Salin Kode';
            btn.classList.remove('copied');
          }, 2000);
        } catch (err) {
          console.error('Gagal menyalin:', err);
          showToast('Gagal menyalin kode.');
        }
      });
    });
  }

  function updateHeaderNav(activeRoute) {
    document.querySelectorAll('.site-nav-link[aria-current="page"]').forEach(link => {
      link.removeAttribute('aria-current');
    });
    const navKeys = {
      beranda: 'beranda',
      tentang: 'tentang',
      article: 'artikel',
      artikel: 'artikel',
      book: 'buku',
      manuscript: 'naskah'
    };
    if (navKeys[activeRoute]) {
      const activeLink = document.querySelector(`.site-nav-link[data-nav="${navKeys[activeRoute]}"]`);
      if (activeLink) activeLink.setAttribute('aria-current', 'page');
    } else if (activeRoute === 'kategori' && dom.categoryToggle) {
      dom.categoryToggle.setAttribute('aria-current', 'page');
    }
  }

  function handleRoute() {
    const routeVersion = ++state.routeVersion;
    const rawHash = window.location.hash.replace(/^#/, '').trim();
    if (!rawHash || rawHash === 'beranda') {
      updateHeaderNav('beranda');
      renderHomePage();
      return;
    }
    if (rawHash === 'tentang') {
      updateHeaderNav('tentang');
      renderAboutPage();
      return;
    }
    if (rawHash.startsWith('jenis/')) {
      const type = rawHash.slice('jenis/'.length);
      updateHeaderNav(type);
      if (['article', 'book', 'manuscript'].includes(type)) renderTypePage(type);
      else renderHomePage();
      return;
    }
    if (rawHash.startsWith('kategori/')) {
      updateHeaderNav('kategori');
      const encodedCategory = rawHash.slice('kategori/'.length);
      let category = encodedCategory;
      try {
        category = decodeURIComponent(encodedCategory);
      } catch (err) {
        // Hash kategori yang malformed tetap ditampilkan sebagai teks, bukan menghentikan router.
      }
      const match = getCategories().find(([name]) => name.toLowerCase() === category.toLowerCase());
      renderCategoryPage(match ? match[0] : category);
      return;
    }
    updateHeaderNav('artikel');
    const articleViewVisible = dom.appLayout && !dom.appLayout.classList.contains('hidden');
    const targetAnchor = document.getElementById(rawHash);
    if (articleViewVisible && targetAnchor && state.currentArticle) {
      targetAnchor.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    loadArticleById(rawHash, routeVersion);
  }

  // =========================================================================
  // Inisialisasi
  // =========================================================================

  function init() {
    setupCategoryMenu();
    loadIndexData();

    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace(/^#/, '').trim();
      // Jika hash merujuk ke elemen id heading dalam artikel saat ini, biarkan browser scroll
      const articleViewVisible = dom.appLayout && !dom.appLayout.classList.contains('hidden');
      if (articleViewVisible && state.currentArticle && document.getElementById(hash)) {
        return;
      }
      handleRoute();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
