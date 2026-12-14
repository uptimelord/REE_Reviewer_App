/* ==========================================================================
   REE Mastery Studio — Private Resource Library
   Lazy-loaded catalog & on-demand payloads, XSS-safe DOM rendering,
   PDF.js (HTTP Range + PasswordException modal) / file:// iframe fallback,
   Video, Anki, G-Forms, DOCX, Markdown, and Image/OCR viewers.
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_BOOKMARKS = "ree_lib_bookmarks_v1";
  const STORAGE_PROGRESS = "ree_lib_progress_v1";
  const PAGE_SIZE = 24;
  const IS_FILE = location.protocol === "file:";

  const state = {
    catalog: null,
    catalogPromise: null,
    authRequired: false,
    apiMode: false,
    byId: new Map(),
    searchChunksLoaded: false,
    searchChunksPromise: null,
    searchDocs: [],
    route: "#/resources",
    container: null,
    filters: {
      query: "",
      subject: "All",
      format: "All",
      quick: "", // "", "bookmarked", "continue", "paired"
      page: 1,
    },
    pdfjs: null,
    pdfjsPromise: null,
    activeCleanup: null,
  };

  // -------------------- Safe Local Storage --------------------
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getBookmarks() {
    const arr = readStore(STORAGE_BOOKMARKS, []);
    return Array.isArray(arr) ? arr : [];
  }

  function isBookmarked(id) {
    return getBookmarks().includes(id);
  }

  function toggleBookmark(id) {
    const set = new Set(getBookmarks());
    if (set.has(id)) set.delete(id);
    else set.add(id);
    writeStore(STORAGE_BOOKMARKS, [...set]);
    return set.has(id);
  }

  function getProgressMap() {
    const obj = readStore(STORAGE_PROGRESS, {});
    return obj && typeof obj === "object" ? obj : {};
  }

  function getItemProgress(id) {
    return getProgressMap()[id] || null;
  }

  function saveItemProgress(id, patch) {
    const map = getProgressMap();
    map[id] = { ...(map[id] || {}), ...patch, updatedAt: Date.now() };
    writeStore(STORAGE_PROGRESS, map);
  }

  // -------------------- DOM & Text Helpers --------------------
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "className") node.className = v;
      else if (k === "textContent") node.textContent = v;
      else if (k === "dataset" && typeof v === "object") {
        for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = String(dv);
      } else if (k.startsWith("on") && typeof v === "function") {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else if (v === true) {
        node.setAttribute(k, "");
      } else {
        node.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function renderMath(target, expr, displayMode) {
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(expr, target, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false,
        });
        return;
      } catch (_) {}
    }
    target.textContent = displayMode ? `$$${expr}$$` : `$${expr}$`;
  }

  // XSS-safe inline parser: $$display$$, $inline$, **bold**, *italic*, `code`, [label](href)
  function renderInlineText(parent, text) {
    if (!text) return;
    const tokenRe = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
    let lastIdx = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const tok = match[0];
      if (tok.startsWith("$$") && tok.endsWith("$$")) {
        const div = document.createElement("div");
        renderMath(div, tok.slice(2, -2).trim(), true);
        parent.appendChild(div);
      } else if (tok.startsWith("$") && tok.endsWith("$")) {
        const span = document.createElement("span");
        renderMath(span, tok.slice(1, -1), false);
        parent.appendChild(span);
      } else if (tok.startsWith("**") && tok.endsWith("**")) {
        const strong = document.createElement("strong");
        renderInlineText(strong, tok.slice(2, -2));
        parent.appendChild(strong);
      } else if (tok.startsWith("*") && tok.endsWith("*")) {
        const em = document.createElement("em");
        renderInlineText(em, tok.slice(1, -1));
        parent.appendChild(em);
      } else if (tok.startsWith("`") && tok.endsWith("`")) {
        const code = document.createElement("code");
        code.textContent = tok.slice(1, -1);
        parent.appendChild(code);
      } else if (tok.startsWith("[")) {
        const m = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const href = m[2].trim();
          if (href.startsWith("#/")) {
            const a = el("a", { href, textContent: m[1] });
            a.addEventListener("click", (e) => {
              if (href.startsWith("#/resources")) {
                e.preventDefault();
                location.hash = href;
              }
            });
            parent.appendChild(a);
          } else {
            parent.appendChild(document.createTextNode(m[1]));
          }
        } else {
          parent.appendChild(document.createTextNode(tok));
        }
      }
      lastIdx = tokenRe.lastIndex;
    }
    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  // XSS-safe HTML sanitizer for Anki card fields (allows safe formatting & private_library images only)
  function appendSafeAnkiHtml(parent, rawHtml, onImageClick) {
    const str = String(rawHtml || "");
    if (!str.includes("<")) {
      renderInlineText(parent, str);
      return;
    }
    const doc = new DOMParser().parseFromString(str, "text/html");
    const ALLOWED = new Set([
      "P", "DIV", "SPAN", "BR", "B", "STRONG", "I", "EM", "U", "SUB", "SUP",
      "UL", "OL", "LI", "CODE", "PRE", "HR", "BLOCKQUOTE", "TABLE", "THEAD",
      "TBODY", "TR", "TH", "TD", "IMG",
    ]);

    function walk(srcNode, destParent) {
      for (const child of srcNode.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
          renderInlineText(destParent, child.textContent);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const tag = child.tagName.toUpperCase();
          if (!ALLOWED.has(tag)) {
            walk(child, destParent);
            continue;
          }
          if (tag === "IMG") {
            const src = child.getAttribute("src") || "";
            if (src.startsWith("private_library/")) {
              const img = el("img", {
                src: resolveAssetUrl(src),
                alt: child.getAttribute("alt") || "Card figure",
                loading: "lazy",
              });
              if (onImageClick) img.addEventListener("click", () => onImageClick(img.src));
              destParent.appendChild(img);
            }
            continue;
          }
          const clone = document.createElement(tag.toLowerCase());
          walk(child, clone);
          destParent.appendChild(clone);
        }
      }
    }
    walk(doc.body, parent);
  }

  // -------------------- Script & Network Loaders --------------------
  const scriptPromises = new Map();
  function loadScript(url) {
    if (scriptPromises.has(url)) return scriptPromises.get(url);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => {
        scriptPromises.delete(url);
        reject(new Error(`Failed to load script: ${url}`));
      };
      document.head.appendChild(s);
    });
    scriptPromises.set(url, p);
    return p;
  }

  function resolveAssetUrl(relPath) {
    if (!relPath) return "";
    if (relPath.startsWith("http://") || relPath.startsWith("https://") || relPath.startsWith("/")) {
      return relPath;
    }
    if (state.apiMode) {
      return `/api/library/asset?path=${encodeURIComponent(relPath)}`;
    }
    return relPath;
  }

  async function fetchJson(url) {
    const res = await fetch(url, { credentials: "same-origin" });
    if (res.status === 401) {
      const err = new Error("AUTH_REQUIRED");
      err.status = 401;
      throw err;
    }
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("json")) {
      // Static server returning HTML/fallback
      const text = await res.text();
      return JSON.parse(text);
    }
    return res.json();
  }

  async function loadPayload({ jsonUrl, jsUrl, globalName, key }) {
    window[globalName] = window[globalName] || {};
    if (key && window[globalName][key]) return window[globalName][key];

    if (!IS_FILE && jsonUrl) {
      const urls = state.apiMode
        ? [resolveAssetUrl(jsonUrl), jsonUrl]
        : [jsonUrl];
      for (const u of urls) {
        try {
          const data = await fetchJson(u);
          if (key) window[globalName][key] = data;
          return data;
        } catch (err) {
          if (err && err.status === 401) throw err;
        }
      }
    }

    if (jsUrl) {
      await loadScript(jsUrl);
      if (key && window[globalName][key]) return window[globalName][key];
      return window[globalName];
    }
    throw new Error(`Payload unavailable: ${jsonUrl || jsUrl}`);
  }

  // -------------------- Catalog Loading --------------------
  async function ensureCatalog() {
    if (state.catalog) return state.catalog;
    if (state.catalogPromise) return state.catalogPromise;

    state.catalogPromise = (async () => {
      let data = null;
      if (!IS_FILE) {
        try {
          const res = await fetch("/api/library/catalog", { credentials: "same-origin" });
          if (res.status === 401) {
            state.apiMode = true;
            state.authRequired = true;
            state.catalogPromise = null;
            return { needsAuth: true };
          }
          const ct = res.headers.get("content-type") || "";
          if (res.ok && ct.includes("json")) {
            data = await res.json();
            state.apiMode = true;
            state.authRequired = false;
          }
        } catch (_) {}
      }

      if (!data && !IS_FILE) {
        try {
          data = await fetchJson("private_library/catalog.json");
        } catch (_) {}
      }

      if (!data) {
        await loadScript("private_library/catalog.js");
        data = window.REE_RESOURCE_CATALOG;
      }

      if (!data || !Array.isArray(data.items)) {
        throw new Error("Could not load private_library catalog.");
      }

      state.catalog = data;
      state.byId.clear();
      for (const item of data.items) {
        state.byId.set(item.id, item);
      }
      return data;
    })();

    try {
      return await state.catalogPromise;
    } catch (err) {
      state.catalogPromise = null;
      throw err;
    }
  }

  async function ensureSearchChunks() {
    if (state.searchChunksLoaded) return state.searchDocs;
    if (state.searchChunksPromise) return state.searchChunksPromise;

    state.searchChunksPromise = (async () => {
      const cat = await ensureCatalog();
      if (!cat || cat.needsAuth) return [];
      const chunks = Array.isArray(cat.searchChunks) ? cat.searchChunks : [];
      window.REE_LIB_SEARCH_CHUNKS = window.REE_LIB_SEARCH_CHUNKS || {};
      const all = [];
      for (const ch of chunks) {
        try {
          const payload = await loadPayload({
            jsonUrl: ch.url,
            jsUrl: ch.jsUrl,
            globalName: "REE_LIB_SEARCH_CHUNKS",
            key: ch.chunk,
          });
          if (payload && Array.isArray(payload.items)) {
            all.push(...payload.items);
          }
        } catch (_) {}
      }
      state.searchDocs = all;
      state.searchChunksLoaded = true;
      return all;
    })();

    return state.searchChunksPromise;
  }

  async function loadOcrForSha(sha256) {
    if (!sha256) return null;
    try {
      return await loadPayload({
        jsonUrl: `private_library/ocr/${sha256}.json`,
        jsUrl: `private_library/ocr/${sha256}.js`,
        globalName: "REE_LIB_OCR",
        key: sha256,
      });
    } catch (_) {
      return null;
    }
  }

  async function loadPdfTextData(item) {
    let textData = null;
    if (item.textIndexUrl || item.textIndexJsUrl) {
      try {
        textData = await loadPayload({
          jsonUrl: item.textIndexUrl,
          jsUrl: item.textIndexJsUrl,
          globalName: "REE_LIB_TEXT_INDEX",
          key: item.sha256,
        });
      } catch (_) {}
    }
    const ocrData = await loadOcrForSha(item.sha256);
    if (ocrData && Array.isArray(ocrData.pages) && ocrData.pages.length) {
      return ocrData;
    }
    return textData;
  }

  // -------------------- Bidirectional API Helpers --------------------
  async function getResourcesForGuide(guideId) {
    if (!guideId) return [];
    const cat = await ensureCatalog();
    if (!cat || cat.needsAuth || !Array.isArray(cat.items)) return [];
    return cat.items.filter((it) => Array.isArray(it.guideIds) && it.guideIds.includes(guideId));
  }

  async function getResourcesForQuestion(question) {
    if (!question) return [];
    const cat = await ensureCatalog();
    if (!cat || cat.needsAuth || !Array.isArray(cat.items)) return [];
    const qId = question.id || "";
    const qTopic = (question.topic || "").toLowerCase();
    const qSubject = (question.subject || "").toLowerCase();
    const qGuide = question.guideId || "";
    const matches = [];
    for (const it of cat.items) {
      if (qGuide && Array.isArray(it.guideIds) && it.guideIds.includes(qGuide)) {
        matches.push(it);
        continue;
      }
      if (qTopic && Array.isArray(it.practiceTopics) && it.practiceTopics.some((t) => t.toLowerCase() === qTopic)) {
        matches.push(it);
        continue;
      }
      if (qId && Array.isArray(it.linkedPracticeIds) && it.linkedPracticeIds.includes(qId)) {
        matches.push(it);
      }
    }
    if (!matches.length && qSubject) {
      return cat.items
        .filter((it) => (it.subject || "").toLowerCase() === qSubject)
        .slice(0, 6);
    }
    return matches.slice(0, 10);
  }

  // -------------------- Lightbox --------------------
  let lightboxEl = null;
  function openLightbox(imgSrc, caption = "") {
    if (!lightboxEl) {
      lightboxEl = el("dialog", { className: "res-lightbox", "aria-label": "Zoomed image" });
      lightboxEl.addEventListener("click", (e) => {
        if (e.target === lightboxEl) lightboxEl.close();
      });
      document.body.appendChild(lightboxEl);
    }
    clearNode(lightboxEl);
    const closeBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      textContent: "Close",
      onClick: () => lightboxEl.close(),
    });
    const img = el("img", { src: imgSrc, alt: caption || "Resource figure" });
    const inner = el("div", { className: "res-lightbox-inner" }, [
      el("div", { className: "res-viewer-nav" }, [
        el("span", { className: "small muted", textContent: caption }),
        closeBtn,
      ]),
      img,
    ]);
    lightboxEl.appendChild(inner);
    lightboxEl.showModal();
  }

  // -------------------- Status Badges & Metadata --------------------
  function buildItemBadges(item) {
    const badges = [];
    if (item.needsPass || item.status === "locked_encrypted") {
      badges.push(el("span", { className: "res-badge res-badge--bad", textContent: "Locked PDF" }));
    }
    if (item.ocrStatus === "done") {
      badges.push(el("span", { className: "res-badge res-badge--good", textContent: "Scanned + OCR" }));
    } else if (item.ocrStatus === "partial") {
      badges.push(el("span", { className: "res-badge res-badge--warn", textContent: "Partial OCR" }));
    } else if (item.ocrStatus === "pending") {
      badges.push(el("span", { className: "res-badge res-badge--warn", textContent: "Scanned (OCR Pending)" }));
    }
    if (item.pairedResourceId) {
      const label = item.pairRole === "questions" ? "Paired Solutions" : "Paired Questions";
      badges.push(el("span", { className: "res-badge res-badge--accent", textContent: label }));
    }
    if (item.format === "anki" || item.format === "gforms") {
      badges.push(el("span", { className: "res-badge", textContent: `${item.itemCount || 0} items` }));
    } else if (item.format === "pdf" && item.pageCount) {
      badges.push(el("span", { className: "res-badge", textContent: `${item.pageCount} pp` }));
    } else if (item.format === "video" && item.durationSec) {
      badges.push(el("span", { className: "res-badge", textContent: formatTime(item.durationSec) }));
    }
    return badges;
  }

  function formatLabel(fmt) {
    const map = {
      pdf: "PDF",
      anki: "Anki Deck",
      gforms: "G-Forms Archive",
      video: "Video Lesson",
      docx: "Word Doc",
      markdown: "Study Note",
      image: "Scan Image",
    };
    return map[fmt] || fmt.toUpperCase();
  }

  function subjectMatches(itemSubject, filterSubject) {
    if (filterSubject === "All") return true;
    const s = (itemSubject || "").toLowerCase();
    if (filterSubject === "Math") return s === "mathematics" || s === "math";
    if (filterSubject === "General / Mixed") return s === "general" || s.includes("mixed");
    return s === filterSubject.toLowerCase();
  }

  function formatMatches(itemFormat, filterFormat) {
    if (filterFormat === "All") return true;
    if (filterFormat === "PDF") return itemFormat === "pdf";
    if (filterFormat === "Anki") return itemFormat === "anki";
    if (filterFormat === "G-Forms") return itemFormat === "gforms";
    if (filterFormat === "Videos") return itemFormat === "video";
    if (filterFormat === "Word & Notes") return itemFormat === "docx" || itemFormat === "markdown";
    if (filterFormat === "Images") return itemFormat === "image";
    return true;
  }

  // -------------------- Snippet Highlighter --------------------
  function buildSnippetNode(text, query) {
    const box = el("div", { className: "res-snippet" });
    const q = query.trim().toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) {
      box.textContent = text.slice(0, 150) + (text.length > 150 ? "…" : "");
      return box;
    }
    const start = Math.max(0, idx - 55);
    const end = Math.min(text.length, idx + q.length + 85);
    if (start > 0) box.appendChild(document.createTextNode("…"));
    box.appendChild(document.createTextNode(text.slice(start, idx)));
    box.appendChild(el("mark", { textContent: text.slice(idx, idx + q.length) }));
    box.appendChild(document.createTextNode(text.slice(idx + q.length, end)));
    if (end < text.length) box.appendChild(document.createTextNode("…"));
    return box;
  }

  // -------------------- Auth Unlock View --------------------
  function renderAuthGate(container) {
    clearNode(container);
    const errBox = el("div", { className: "res-error", hidden: true });
    const input = el("input", {
      type: "password",
      className: "res-input",
      placeholder: "Enter library passphrase",
      autocomplete: "current-password",
      required: true,
    });
    const submitBtn = el("button", { type: "submit", className: "btn btn-primary", textContent: "Unlock Private Library" });
    const form = el("form", { className: "res-auth-form" }, [input, errBox, submitBtn]);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.hidden = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Unlocking…";
      try {
        const res = await fetch("/api/library/auth", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ passphrase: input.value, code: input.value }),
        });
        if (!res.ok) {
          let msg = "Incorrect passphrase. Please try again.";
          try {
            const j = await res.json();
            if (j && j.error) msg = j.error;
          } catch (_) {}
          errBox.textContent = msg;
          errBox.hidden = false;
          submitBtn.disabled = false;
          submitBtn.textContent = "Unlock Private Library";
          return;
        }
        state.authRequired = false;
        state.catalog = null;
        state.catalogPromise = null;
        await renderResourcesView(container, state.route);
      } catch (err) {
        errBox.textContent = "Network error while unlocking library.";
        errBox.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Unlock Private Library";
      }
    });

    const card = el("div", { className: "res-auth-card" }, [
      el("h1", { textContent: "Private Resource Library" }),
      el("p", { textContent: "Enter your review passphrase to unlock the hosted PDFs, video lessons, Anki decks, and archived G-Forms." }),
      form,
    ]);
    container.appendChild(card);
  }

  // -------------------- Catalog Browser View --------------------
  function renderCatalogBrowser(container) {
    clearNode(container);
    const items = state.catalog.items || [];
    const shell = el("div", { className: "res-shell" });

    const metaEl = el("p", {
      className: "res-meta",
      role: "status",
      textContent: `${items.length} study materials · PDFs, OCR scans, videos, Anki, G-Forms & notes`,
    });

    const searchInput = el("input", {
      type: "search",
      placeholder: "Search titles, formulas, OCR text, Anki, G-Forms…",
      "aria-label": "Search resources",
      value: state.filters.query,
    });

    const clearSearchBtn = el("button", {
      type: "button",
      className: "res-search-clear",
      "aria-label": "Clear search",
      textContent: "×",
      hidden: !state.filters.query,
      onClick: () => {
        state.filters.query = "";
        state.filters.page = 1;
        searchInput.value = "";
        clearSearchBtn.hidden = true;
        updateList();
      },
    });

    const head = el("header", { className: "res-head" }, [
      el("div", {}, [el("h1", { textContent: "Resources" }), metaEl]),
      el("label", { className: "res-search-wrap" }, [searchInput, clearSearchBtn]),
    ]);

    const subjects = ["All", "EE", "ESAS", "Math", "General / Mixed"];
    const formats = ["All", "PDF", "Anki", "G-Forms", "Videos", "Word & Notes", "Images"];
    const quicks = [
      { key: "bookmarked", label: "Bookmarked" },
      { key: "continue", label: "Continue Reading" },
      { key: "paired", label: "Paired Q&A" },
    ];

    const filterStack = el("div", { className: "res-filter-stack" });

    function makePillRow(label, options, currentVal, onSelect) {
      const row = el("div", { className: "res-filter-row", role: "group", "aria-label": label });
      row.appendChild(el("span", { className: "res-filter-label", textContent: label }));
      for (const opt of options) {
        const val = typeof opt === "string" ? opt : opt.key;
        const text = typeof opt === "string" ? opt : opt.label;
        const btn = el("button", {
          type: "button",
          className: "res-pill-btn",
          "aria-pressed": String(currentVal === val),
          textContent: text,
          onClick: () => onSelect(val),
        });
        row.appendChild(btn);
      }
      return row;
    }

    const listHost = el("div");
    shell.append(head, filterStack, listHost);
    container.appendChild(shell);

    function renderFilterRows() {
      clearNode(filterStack);
      filterStack.appendChild(
        makePillRow("Subject", subjects, state.filters.subject, (val) => {
          state.filters.subject = val;
          state.filters.page = 1;
          renderFilterRows();
          updateList();
        })
      );
      filterStack.appendChild(
        makePillRow("Format", formats, state.filters.format, (val) => {
          state.filters.format = val;
          state.filters.page = 1;
          renderFilterRows();
          updateList();
        })
      );
      filterStack.appendChild(
        makePillRow("Quick", quicks, state.filters.quick, (val) => {
          state.filters.quick = state.filters.quick === val ? "" : val;
          state.filters.page = 1;
          renderFilterRows();
          updateList();
        })
      );
    }

    let searchTimer = null;
    searchInput.addEventListener("input", () => {
      state.filters.query = searchInput.value;
      state.filters.page = 1;
      clearSearchBtn.hidden = !state.filters.query;
      updateList();
      if (state.filters.query.trim().length >= 2 && !state.searchChunksLoaded) {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(async () => {
          await ensureSearchChunks();
          updateList();
        }, 220);
      }
    });

    function updateList() {
      clearNode(listHost);
      const q = state.filters.query.trim().toLowerCase();
      const bookmarks = new Set(getBookmarks());
      const progress = getProgressMap();

      const chunkMap = new Map();
      if (q.length >= 2 && state.searchChunksLoaded) {
        for (const doc of state.searchDocs) {
          if (doc.text && doc.text.toLowerCase().includes(q)) {
            chunkMap.set(doc.id, doc.text);
          }
        }
      }

      const filtered = items.filter((it) => {
        if (!subjectMatches(it.subject, state.filters.subject)) return false;
        if (!formatMatches(it.format, state.filters.format)) return false;
        if (state.filters.quick === "bookmarked" && !bookmarks.has(it.id)) return false;
        if (state.filters.quick === "continue" && !progress[it.id]) return false;
        if (state.filters.quick === "paired" && !it.pairedResourceId) return false;
        if (q) {
          const hay = `${it.title || ""} ${it.filename || ""} ${it.topic || ""} ${it.code || ""}`.toLowerCase();
          if (!hay.includes(q) && !chunkMap.has(it.id)) return false;
        }
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (state.filters.page > totalPages) state.filters.page = totalPages;
      const start = (state.filters.page - 1) * PAGE_SIZE;
      const pageItems = filtered.slice(start, start + PAGE_SIZE);

      const searchNote = q.length >= 2 && !state.searchChunksLoaded ? " (indexing full-text chunks…)" : "";
      metaEl.textContent = `${filtered.length} of ${items.length} resources${searchNote}`;

      if (!pageItems.length) {
        listHost.appendChild(
          el("p", {
            className: "muted",
            textContent: "No resources match those filters. Try clearing your search or switching Subject/Format.",
          })
        );
        return;
      }

      const grid = el("div", { className: "res-grid" });
      for (const it of pageItems) {
        const bookmarked = bookmarks.has(it.id);
        const prog = progress[it.id];
        const href = `#/resources/${encodeURIComponent(it.id)}`;

        const bBtn = el("button", {
          type: "button",
          className: "res-bookmark-btn",
          "aria-pressed": String(bookmarked),
          "aria-label": bookmarked ? "Remove bookmark" : "Bookmark resource",
          textContent: bookmarked ? "★" : "☆",
          onClick: () => {
            const now = toggleBookmark(it.id);
            bBtn.setAttribute("aria-pressed", String(now));
            bBtn.textContent = now ? "★" : "☆";
          },
        });

        let progLabel = formatBytes(it.size);
        if (prog) {
          if (prog.page) progLabel = `Continue · p.${prog.page}`;
          else if (prog.cardIndex) progLabel = `Continue · #${prog.cardIndex}`;
          else if (prog.videoSec) progLabel = `Resume · ${formatTime(prog.videoSec)}`;
        }

        const cardChildren = [
          el("div", { className: "res-card-top" }, [
            el("span", { className: "res-format-tag", textContent: `${formatLabel(it.format)} · ${it.subject}` }),
            bBtn,
          ]),
          el("h3", { className: "res-card-title" }, [el("a", { href, textContent: it.title })]),
          el("div", { className: "res-card-sub", textContent: it.topic || it.folder || "" }),
          el("div", { className: "res-badges" }, buildItemBadges(it)),
        ];

        if (q && chunkMap.has(it.id)) {
          cardChildren.push(buildSnippetNode(chunkMap.get(it.id), q));
        }

        cardChildren.push(
          el("div", { className: "res-card-foot" }, [
            el("span", { textContent: progLabel }),
            el("a", { className: "btn btn-secondary btn-sm", href, textContent: "Open" }),
          ])
        );

        grid.appendChild(el("article", { className: "res-card" }, cardChildren));
      }
      listHost.appendChild(grid);

      if (totalPages > 1) {
        const prevBtn = el("button", {
          type: "button",
          className: "btn btn-secondary btn-sm",
          textContent: "← Previous",
          disabled: state.filters.page <= 1,
          onClick: () => {
            state.filters.page -= 1;
            updateList();
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
        });
        const nextBtn = el("button", {
          type: "button",
          className: "btn btn-secondary btn-sm",
          textContent: "Next →",
          disabled: state.filters.page >= totalPages,
          onClick: () => {
            state.filters.page += 1;
            updateList();
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
        });
        listHost.appendChild(
          el("nav", { className: "res-pagination", "aria-label": "Resources pagination" }, [
            prevBtn,
            el("span", { className: "small muted", textContent: `Page ${state.filters.page} of ${totalPages}` }),
            nextBtn,
          ])
        );
      }
    }

    renderFilterRows();
    updateList();
  }

  // -------------------- Viewer Shared Header --------------------
  function renderViewerHeader(item, extraActions = []) {
    const bookmarked = isBookmarked(item.id);
    const bBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": String(bookmarked),
      textContent: bookmarked ? "★ Bookmarked" : "☆ Bookmark",
      onClick: () => {
        const now = toggleBookmark(item.id);
        bBtn.setAttribute("aria-pressed", String(now));
        bBtn.textContent = now ? "★ Bookmarked" : "☆ Bookmark";
      },
    });

    const chips = [];
    for (const gid of item.guideIds || []) {
      chips.push(
        el("a", {
          className: "res-chip",
          href: `#/guides/${encodeURIComponent(gid)}`,
          textContent: `Study Guide: ${gid}`,
        })
      );
    }
    for (const pt of item.practiceTopics || []) {
      const subj = item.subject || "EE";
      chips.push(
        el("a", {
          className: "res-chip",
          href: `#/${encodeURIComponent(subj)}/${encodeURIComponent(pt)}`,
          textContent: `Practice: ${pt}`,
        })
      );
    }

    const navRight = el("div", { className: "res-toolbar-group" }, [...extraActions, bBtn]);

    return el("header", { className: "res-viewer-head" }, [
      el("div", { className: "res-viewer-nav" }, [
        el("a", { className: "link-back", href: "#/resources", textContent: "← All resources" }),
        navRight,
      ]),
      el("div", { className: "res-viewer-title-row" }, [
        el("h1", { textContent: item.title }),
        el("div", { className: "res-badges" }, buildItemBadges(item)),
      ]),
      chips.length ? el("div", { className: "res-chips-row" }, chips) : null,
    ]);
  }

  // -------------------- 1. PDF Viewer --------------------
  async function loadPdfJs() {
    if (state.pdfjs) return state.pdfjs;
    if (state.pdfjsPromise) return state.pdfjsPromise;
    state.pdfjsPromise = (async () => {
      if (!document.querySelector('link[href*="pdf_viewer.css"]')) {
        document.head.appendChild(el("link", { rel: "stylesheet", href: "vendor/pdfjs/pdf_viewer.css" }));
      }
      const mod = await import("./vendor/pdfjs/pdf.min.mjs");
      mod.GlobalWorkerOptions.workerSrc = "./vendor/pdfjs/pdf.worker.min.mjs";
      state.pdfjs = mod;
      return mod;
    })();
    return state.pdfjsPromise;
  }

  async function renderPdfViewer(container, item, params) {
    const saved = getItemProgress(item.id);
    let currentPage = Math.max(1, Number(params.get("page")) || (saved && saved.page) || 1);
    let scale = 1.15;
    let rotation = 0;
    let showTextDrawer = false;
    let showPairedDrawer = false;
    let textData = null;

    const pairedItem = item.pairedResourceId ? state.byId.get(item.pairedResourceId) : null;
    const extraBtns = [];
    if (pairedItem) {
      const pairBtn = el("button", {
        type: "button",
        className: "btn btn-secondary btn-sm",
        "aria-pressed": "false",
        textContent: item.pairRole === "questions" ? "Reveal Paired Solutions" : "Open Paired Questions",
      });
      extraBtns.push(pairBtn);
      pairBtn.addEventListener("click", () => {
        showPairedDrawer = !showPairedDrawer;
        pairBtn.setAttribute("aria-pressed", String(showPairedDrawer));
        syncDrawers();
      });
    }

    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item, extraBtns));

    const pageInput = el("input", {
      type: "number",
      className: "res-page-input",
      min: "1",
      max: String(item.pageCount || 9999),
      value: String(currentPage),
      "aria-label": "Page number",
    });
    const pageTotalSpan = el("span", { className: "small muted", textContent: `/ ${item.pageCount || "?"}` });
    const prevBtn = el("button", { type: "button", className: "btn btn-secondary btn-sm", textContent: "← Prev" });
    const nextBtn = el("button", { type: "button", className: "btn btn-secondary btn-sm", textContent: "Next →" });
    const textBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": "false",
      textContent: "OCR / Text",
    });

    const zoomSelect = el("select", { className: "res-select", "aria-label": "Zoom level" }, [
      el("option", { value: "0.5", textContent: "50%" }),
      el("option", { value: "0.75", textContent: "75%" }),
      el("option", { value: "1", textContent: "100%" }),
      el("option", { value: "1.15", textContent: "115%", selected: true }),
      el("option", { value: "1.5", textContent: "150%" }),
      el("option", { value: "2", textContent: "200%" }),
      el("option", { value: "2.5", textContent: "250%" }),
    ]);
    const rotateBtn = el("button", { type: "button", className: "btn btn-secondary btn-sm", textContent: "↻ 90°" });
    const searchInput = el("input", {
      type: "search",
      className: "res-input",
      style: "width: 11rem; padding: 0.3rem 0.55rem; font-size: 0.85rem;",
      placeholder: "Find in PDF…",
      "aria-label": "Find in PDF",
    });

    const toolbar = el("div", { className: "res-toolbar" }, [
      el("div", { className: "res-toolbar-group" }, [prevBtn, pageInput, pageTotalSpan, nextBtn]),
      !IS_FILE ? el("div", { className: "res-toolbar-group" }, [zoomSelect, rotateBtn]) : null,
      el("div", { className: "res-toolbar-group" }, [searchInput, textBtn]),
    ]);

    const layout = el("div", { className: "res-pdf-layout" });
    const stageHost = el("div");
    const drawerHost = el("div", { className: "res-drawer", hidden: true });
    layout.append(stageHost, drawerHost);
    shell.append(toolbar, layout);
    container.appendChild(shell);

    async function ensureTextLoaded() {
      if (!textData) textData = await loadPdfTextData(item);
      return textData;
    }

    async function syncDrawers() {
      if (!showTextDrawer && !showPairedDrawer) {
        layout.classList.remove("has-drawer");
        drawerHost.hidden = true;
        return;
      }
      layout.classList.add("has-drawer");
      drawerHost.hidden = false;
      clearNode(drawerHost);

      if (showPairedDrawer && pairedItem) {
        drawerHost.appendChild(
          el("div", { className: "res-viewer-nav" }, [
            el("h2", { textContent: pairedItem.title }),
            el("a", {
              className: "btn btn-secondary btn-sm",
              href: `#/resources/${encodeURIComponent(pairedItem.id)}`,
              textContent: "Open full view",
            }),
          ])
        );
        if (IS_FILE) {
          drawerHost.appendChild(
            el("iframe", {
              className: "res-pdf-iframe",
              style: "height: 60vh;",
              type: "application/pdf",
              src: `${pairedItem.blobUrl}#page=${currentPage}`,
              title: pairedItem.title,
            })
          );
        } else {
          const pData = await loadPdfTextData(pairedItem);
          if (pData && Array.isArray(pData.pages)) {
            for (const pg of pData.pages.slice(0, 60)) {
              drawerHost.appendChild(
                el("div", { className: "res-text-page" }, [
                  el("div", { className: "res-text-page-head" }, [el("strong", { textContent: `Page ${pg.page}` })]),
                  el("pre", { textContent: pg.text || "(No extracted text)" }),
                ])
              );
            }
          }
        }
        return;
      }

      if (showTextDrawer) {
        drawerHost.appendChild(el("h2", { textContent: "Extracted / OCR Text" }));
        const data = await ensureTextLoaded();
        if (!data || !Array.isArray(data.pages) || !data.pages.length) {
          drawerHost.appendChild(
            el("p", {
              className: "muted small",
              textContent: item.ocrStatus === "pending"
                ? "OCR text is not yet generated for this scanned PDF."
                : "No selectable text found.",
            })
          );
          return;
        }
        const q = searchInput.value.trim().toLowerCase();
        const pages = q
          ? data.pages.filter((p) => (p.text || "").toLowerCase().includes(q))
          : data.pages;
        if (!pages.length) {
          drawerHost.appendChild(el("p", { className: "muted small", textContent: `No pages match "${searchInput.value}".` }));
          return;
        }
        for (const pg of pages.slice(0, 80)) {
          const card = el("div", { className: `res-text-page${pg.page === currentPage ? " is-current" : ""}` }, [
            el("div", { className: "res-text-page-head" }, [
              el("strong", { textContent: `Page ${pg.page}` }),
              el("button", {
                type: "button",
                className: "btn btn-ghost btn-sm",
                textContent: "Jump",
                onClick: () => goToPage(pg.page),
              }),
            ]),
            el("pre", { textContent: pg.text || "" }),
          ]);
          drawerHost.appendChild(card);
        }
      }
    }

    textBtn.addEventListener("click", () => {
      showTextDrawer = !showTextDrawer;
      textBtn.setAttribute("aria-pressed", String(showTextDrawer));
      syncDrawers();
    });

    searchInput.addEventListener("input", () => {
      if (searchInput.value.trim().length >= 2) {
        showTextDrawer = true;
        textBtn.setAttribute("aria-pressed", "true");
        syncDrawers();
      }
    });

    let pdfDoc = null;
    let renderTask = null;
    let iframeEl = null;

    async function goToPage(num) {
      const maxP = pdfDoc ? pdfDoc.numPages : (item.pageCount || 9999);
      currentPage = Math.max(1, Math.min(maxP, Math.floor(Number(num) || 1)));
      pageInput.value = String(currentPage);
      saveItemProgress(item.id, { page: currentPage });
      if (IS_FILE && iframeEl) {
        iframeEl.src = `${item.blobUrl}#page=${currentPage}`;
      } else if (pdfDoc) {
        await renderPdfJsPage();
      }
      if (showTextDrawer) syncDrawers();
    }

    prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
    nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
    pageInput.addEventListener("change", () => goToPage(pageInput.value));

    if (IS_FILE) {
      if (item.needsPass) {
        stageHost.appendChild(
          el("div", { className: "res-auth-card", style: "margin: 1rem auto;" }, [
            el("h2", { textContent: "Password-Protected PDF" }),
            el("p", {
              className: "muted small",
              textContent: "This file is encrypted. Your browser's inline PDF frame below will prompt for the password if supported, or open over HTTP(S) for the built-in PDF.js password prompt.",
            }),
          ])
        );
      }
      iframeEl = el("iframe", {
        className: "res-pdf-iframe",
        type: "application/pdf",
        src: `${item.blobUrl}#page=${currentPage}`,
        title: item.title,
      });
      stageHost.appendChild(iframeEl);
      return;
    }

    // HTTP(S) PDF.js mode with Range streaming + PasswordException modal
    const pdfStage = el("div", { className: "res-pdf-stage" });
    const pageWrap = el("div", { className: "res-pdf-page-wrap" });
    const canvas = document.createElement("canvas");
    const textLayerDiv = el("div", { className: "textLayer" });
    pageWrap.append(canvas, textLayerDiv);
    pdfStage.appendChild(pageWrap);
    stageHost.appendChild(pdfStage);

    async function renderPdfJsPage() {
      if (!pdfDoc) return;
      if (renderTask) {
        try { renderTask.cancel(); } catch (_) {}
      }
      const page = await pdfDoc.getPage(currentPage);
      const viewport = page.getViewport({ scale, rotation });
      const outputScale = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      pageWrap.style.width = `${Math.floor(viewport.width)}px`;
      pageWrap.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext("2d");
      const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;
      renderTask = page.render({ canvasContext: ctx, viewport, transform });
      await renderTask.promise.catch(() => {});

      clearNode(textLayerDiv);
      if (state.pdfjs && state.pdfjs.TextLayer) {
        try {
          const textContent = await page.getTextContent();
          const tl = new state.pdfjs.TextLayer({
            textContentSource: textContent,
            container: textLayerDiv,
            viewport,
          });
          await tl.render();
        } catch (_) {}
      }
    }

    zoomSelect.addEventListener("change", () => {
      scale = Number(zoomSelect.value) || 1.15;
      renderPdfJsPage();
    });
    rotateBtn.addEventListener("click", () => {
      rotation = (rotation + 90) % 360;
      renderPdfJsPage();
    });

    async function openWithPassword(password) {
      const pdfjs = await loadPdfJs();
      const task = pdfjs.getDocument({
        url: resolveAssetUrl(item.blobUrl),
        rangeChunkSize: 65536,
        disableAutoFetch: true,
        disableStream: false,
        password: password || undefined,
      });

      try {
        pdfDoc = await task.promise;
        pageTotalSpan.textContent = `/ ${pdfDoc.numPages}`;
        pageInput.max = String(pdfDoc.numPages);
        await goToPage(currentPage);
      } catch (err) {
        if (err && err.name === "PasswordException") {
          const isIncorrect = err.code === pdfjs.PasswordResponses.INCORRECT_PASSWORD;
          clearNode(stageHost);
          const pwInput = el("input", {
            type: "password",
            className: "res-input",
            placeholder: "Enter PDF password (never stored)",
            required: true,
          });
          const errMsg = el("div", {
            className: "res-error",
            hidden: !isIncorrect,
            textContent: "Incorrect password. Please try again.",
          });
          const pwForm = el("form", { className: "res-auth-form" }, [
            pwInput,
            errMsg,
            el("button", { type: "submit", className: "btn btn-primary", textContent: "Open PDF" }),
          ]);
          pwForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const pw = pwInput.value;
            pwInput.value = "";
            clearNode(stageHost);
            stageHost.appendChild(pdfStage);
            openWithPassword(pw);
          });
          stageHost.appendChild(
            el("div", { className: "res-auth-card", style: "margin: 2rem auto;" }, [
              el("h2", { textContent: "Password Required" }),
              el("p", {
                className: "muted small",
                textContent: `${item.filename} is encrypted. Enter its password to view in-app (passwords are never saved).`,
              }),
              pwForm,
            ])
          );
          return;
        }
        clearNode(stageHost);
        stageHost.appendChild(el("div", { className: "res-error", textContent: `Could not render PDF: ${err.message || err}` }));
      }
    }

    await openWithPassword(null);
    state.activeCleanup = () => {
      if (pdfDoc) {
        try { pdfDoc.destroy(); } catch (_) {}
        pdfDoc = null;
      }
    };
  }

  // -------------------- 2. Video Lesson Player --------------------
  function renderVideoViewer(container, item) {
    const saved = getItemProgress(item.id);
    const resumeSec = saved && Number(saved.videoSec) > 0 ? Number(saved.videoSec) : 0;

    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item));

    const video = el("video", {
      controls: true,
      playsinline: true,
      preload: "metadata",
      src: resolveAssetUrl(item.blobUrl),
    });

    const speedSelect = el("select", { className: "res-select", "aria-label": "Playback speed" }, [
      "0.75", "1", "1.25", "1.5", "1.75", "2",
    ].map((s) => el("option", { value: s, textContent: `${s}x`, selected: s === "1" })));

    const back10 = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      textContent: "↺ 10s",
      onClick: () => { video.currentTime = Math.max(0, video.currentTime - 10); },
    });
    const fwd10 = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      textContent: "10s ↻",
      onClick: () => { video.currentTime = Math.min(video.duration || 1e9, video.currentTime + 10); },
    });
    const captionsBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": "false",
      textContent: "Captions",
    });
    const statusText = el("span", {
      className: "small muted",
      textContent: resumeSec > 5 ? `Resumed at ${formatTime(resumeSec)}` : "",
    });

    captionsBtn.addEventListener("click", () => {
      const tracks = video.textTracks;
      if (!tracks || !tracks.length) {
        statusText.textContent = "No closed-caption track in source video — use chapters.";
        return;
      }
      const showing = tracks[0].mode === "showing";
      tracks[0].mode = showing ? "hidden" : "showing";
      captionsBtn.setAttribute("aria-pressed", String(!showing));
    });

    speedSelect.addEventListener("change", () => {
      video.playbackRate = Number(speedSelect.value) || 1;
    });

    video.addEventListener("loadedmetadata", () => {
      if (resumeSec > 5 && resumeSec < (video.duration || 1e9) - 5) {
        video.currentTime = resumeSec;
      }
    });

    let lastSaved = 0;
    const persistTime = () => {
      const now = Date.now();
      if (now - lastSaved > 2500) {
        lastSaved = now;
        saveItemProgress(item.id, { videoSec: Math.floor(video.currentTime) });
      }
    };
    video.addEventListener("timeupdate", persistTime);
    video.addEventListener("pause", () => saveItemProgress(item.id, { videoSec: Math.floor(video.currentTime) }));

    const toolbar = el("div", { className: "res-toolbar" }, [
      el("div", { className: "res-toolbar-group" }, [back10, fwd10, speedSelect, captionsBtn]),
      el("div", { className: "res-toolbar-spacer" }),
      statusText,
    ]);

    const chapters = Array.isArray(item.chapters) ? item.chapters : [];
    const chapterPanel = el("aside", { className: "res-chapter-list" }, [
      el("h2", { style: "margin:0 0 0.25rem; font-size:1rem;", textContent: "Topic Chapters" }),
      ...(chapters.length
        ? chapters.map((ch) =>
            el("button", {
              type: "button",
              className: "res-chapter-btn",
              onClick: () => {
                video.currentTime = Number(ch.t) || 0;
                video.play().catch(() => {});
              },
            }, [
              el("span", { className: "res-chapter-time", textContent: formatTime(ch.t) }),
              el("span", { textContent: ch.label }),
            ])
          )
        : [el("p", { className: "muted small", textContent: "No chapters indexed for this video." })]),
    ]);

    shell.append(
      toolbar,
      el("div", { className: "res-video-shell" }, [
        el("div", { className: "res-video-box" }, [video]),
        chapterPanel,
      ])
    );
    container.appendChild(shell);
  }

  // -------------------- 3. Anki Deck Viewer --------------------
  async function renderAnkiViewer(container, item) {
    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item));
    const statusP = el("p", { className: "muted", textContent: "Loading Anki deck…" });
    shell.appendChild(statusP);
    container.appendChild(shell);

    const payload = await loadPayload({
      jsonUrl: item.payloadUrl,
      jsUrl: item.payloadJsUrl,
      globalName: "REE_LIB_PAYLOADS",
      key: item.id,
    });
    statusP.remove();

    const cards = Array.isArray(payload.cards) ? payload.cards : [];
    const saved = getItemProgress(item.id);
    let studyMode = true; // Front-first: answer hidden until revealed
    let filterMode = "all";
    let searchTerm = "";
    let page = saved && saved.cardIndex ? Math.max(1, Math.ceil(saved.cardIndex / 20)) : 1;

    const searchInput = el("input", {
      type: "search",
      className: "res-input",
      style: "width: 13rem; padding: 0.32rem 0.6rem; font-size: 0.85rem;",
      placeholder: "Search cards…",
      "aria-label": "Search Anki cards",
    });
    const filterSelect = el("select", { className: "res-select", "aria-label": "Filter cards" }, [
      el("option", { value: "all", textContent: `All cards (${cards.length})` }),
      el("option", { value: "verified", textContent: `Verified & Linked (${payload.verifiedCount || 0})` }),
      el("option", { value: "ref", textContent: `Reference Only (${payload.referenceOnlyCount || 0})` }),
    ]);
    const studyBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": "true",
      textContent: "Front-first Study: ON",
    });
    const jumpInput = el("input", {
      type: "number",
      className: "res-page-input",
      min: "1",
      max: String(cards.length),
      placeholder: "#",
      "aria-label": "Jump to card number",
    });

    const toolbar = el("div", { className: "res-toolbar" }, [
      el("div", { className: "res-toolbar-group" }, [searchInput, filterSelect]),
      el("div", { className: "res-toolbar-group" }, [
        studyBtn,
        el("span", { className: "small muted", textContent: "Card #" }),
        jumpInput,
      ]),
    ]);

    const listHost = el("div", { className: "res-deck-list" });
    shell.append(toolbar, listHost);

    function renderCards() {
      clearNode(listHost);
      const q = searchTerm.trim().toLowerCase();
      const filtered = cards.filter((c) => {
        if (filterMode === "verified" && c.referenceOnly) return false;
        if (filterMode === "ref" && !c.referenceOnly) return false;
        if (q) {
          const hay = `${c.question || ""} ${(c.choices || []).join(" ")} ${c.explanation || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const perPage = 20;
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (page > totalPages) page = totalPages;
      const slice = filtered.slice((page - 1) * perPage, page * perPage);

      if (!slice.length) {
        listHost.appendChild(el("p", { className: "muted", textContent: "No cards match your filter." }));
        return;
      }

      for (const c of slice) {
        const badge = c.referenceOnly
          ? el("span", { className: "res-badge res-badge--warn", textContent: "Reference Only (Not Scored)" })
          : el("span", { className: "res-badge res-badge--good", textContent: `Verified · ${c.linkedPracticeId}` });

        const promptBox = el("div", { className: "res-item-prompt" });
        appendSafeAnkiHtml(promptBox, c.question, (src) => openLightbox(src, `Card #${c.index}`));

        const missingBox = Array.isArray(c.missingMedia) && c.missingMedia.length
          ? el("p", { className: "small muted", textContent: `Missing media in source .apkg: ${c.missingMedia.join(", ")}` })
          : null;

        const ansPanel = el("div", { className: "res-answer-panel", hidden: studyMode });
        if (c.answerKey) {
          ansPanel.appendChild(el("div", {}, [el("strong", { textContent: `Answer: ${c.answerKey}` })]));
        }
        if (c.explanation) {
          const expBox = el("div");
          appendSafeAnkiHtml(expBox, c.explanation, (src) => openLightbox(src, `Card #${c.index} Explanation`));
          ansPanel.appendChild(expBox);
        }

        const choicesList = Array.isArray(c.choices) && c.choices.length
          ? el("ul", { className: "res-choices-list" }, c.choices.map((ch, idx) => {
              const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
              const li = el("li", { className: "res-choice-row" }, [
                el("strong", { textContent: `${letter}.` }),
                (() => {
                  const span = el("span");
                  appendSafeAnkiHtml(span, ch, (src) => openLightbox(src));
                  return span;
                })(),
              ]);
              return li;
            }))
          : null;

        const revealBtn = studyMode
          ? el("button", {
              type: "button",
              className: "btn btn-secondary btn-sm",
              textContent: "Reveal Answer & Explanation",
              onClick: () => {
                const nowHidden = !ansPanel.hidden;
                ansPanel.hidden = nowHidden;
                revealBtn.textContent = nowHidden ? "Reveal Answer & Explanation" : "Hide Answer";
                saveItemProgress(item.id, { cardIndex: c.index });
              },
            })
          : null;

        const actions = [revealBtn];
        if (c.linkedPracticeId && c.linkedPackId) {
          actions.push(
            el("a", {
              className: "btn btn-ghost btn-sm",
              href: `#/${encodeURIComponent(item.subject || "EE")}`,
              textContent: `Practice: ${c.linkedPracticeId}`,
            })
          );
        }

        listHost.appendChild(
          el("article", { className: "res-item-card" }, [
            el("div", { className: "res-item-head" }, [
              el("span", { className: "small muted", textContent: `Card #${c.index} of ${cards.length}` }),
              badge,
            ]),
            promptBox,
            missingBox,
            choicesList,
            el("div", { className: "res-toolbar-group" }, actions),
            ansPanel,
          ])
        );
      }

      if (totalPages > 1) {
        listHost.appendChild(
          el("nav", { className: "res-pagination" }, [
            el("button", {
              type: "button",
              className: "btn btn-secondary btn-sm",
              textContent: "← Prev",
              disabled: page <= 1,
              onClick: () => { page -= 1; renderCards(); window.scrollTo({ top: 0, behavior: "smooth" }); },
            }),
            el("span", { className: "small muted", textContent: `Page ${page} of ${totalPages}` }),
            el("button", {
              type: "button",
              className: "btn btn-secondary btn-sm",
              textContent: "Next →",
              disabled: page >= totalPages,
              onClick: () => { page += 1; renderCards(); window.scrollTo({ top: 0, behavior: "smooth" }); },
            }),
          ])
        );
      }
    }

    searchInput.addEventListener("input", () => { searchTerm = searchInput.value; page = 1; renderCards(); });
    filterSelect.addEventListener("change", () => { filterMode = filterSelect.value; page = 1; renderCards(); });
    studyBtn.addEventListener("click", () => {
      studyMode = !studyMode;
      studyBtn.setAttribute("aria-pressed", String(studyMode));
      studyBtn.textContent = `Front-first Study: ${studyMode ? "ON" : "OFF"}`;
      renderCards();
    });
    jumpInput.addEventListener("change", () => {
      const idx = Math.max(1, Math.min(cards.length, Number(jumpInput.value) || 1));
      saveItemProgress(item.id, { cardIndex: idx });
      page = Math.ceil(idx / 20);
      renderCards();
    });

    renderCards();
  }

  // -------------------- 4. G-Forms Original Quiz Viewer --------------------
  async function renderGFormsViewer(container, item) {
    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item));
    const loading = el("p", { className: "muted", textContent: "Loading G-Form questions…" });
    shell.appendChild(loading);
    container.appendChild(shell);

    const payload = await loadPayload({
      jsonUrl: item.payloadUrl,
      jsUrl: item.payloadJsUrl,
      globalName: "REE_LIB_PAYLOADS",
      key: item.id,
    });
    loading.remove();

    const questions = Array.isArray(payload.questions) ? payload.questions : [];
    let hideNotes = true;
    let statusFilter = "all";
    let searchTerm = "";

    const searchInput = el("input", {
      type: "search",
      className: "res-input",
      style: "width: 13rem; padding: 0.32rem 0.6rem; font-size: 0.85rem;",
      placeholder: "Search questions…",
      "aria-label": "Search form questions",
    });
    const filterSelect = el("select", { className: "res-select", "aria-label": "Filter reconciliation status" }, [
      el("option", { value: "all", textContent: `All (${questions.length})` }),
      el("option", { value: "integrated", textContent: "Verified & Scored" }),
      el("option", { value: "duplicate", textContent: "Duplicates" }),
      el("option", { value: "quarantined", textContent: "Quarantined / Reference Only" }),
    ]);
    const hideBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": "true",
      textContent: "Answers & Notes: Hidden",
    });

    const toolbar = el("div", { className: "res-toolbar" }, [
      el("div", { className: "res-toolbar-group" }, [searchInput, filterSelect]),
      el("div", { className: "res-toolbar-spacer" }),
      hideBtn,
    ]);
    const listHost = el("div", { className: "res-deck-list" });
    shell.append(toolbar, listHost);

    function statusBadge(q) {
      if (q.status === "integrated") {
        return el("span", { className: "res-badge res-badge--good", textContent: `Verified & Scored · ${q.linkedPracticeId}` });
      }
      if (q.status === "duplicate_existing_bank") {
        return el("span", { className: "res-badge res-badge--accent", textContent: `Duplicate of ${q.linkedPracticeId}` });
      }
      if (q.status === "duplicate_internal") {
        return el("span", { className: "res-badge res-badge--accent", textContent: `Internal Duplicate (${q.canonicalFormItem || "see canonical"})` });
      }
      return el("span", { className: "res-badge res-badge--warn", textContent: "Quarantined / Reference Only" });
    }

    function renderList() {
      clearNode(listHost);
      const qStr = searchTerm.trim().toLowerCase();
      const filtered = questions.filter((q) => {
        if (statusFilter === "integrated" && q.status !== "integrated") return false;
        if (statusFilter === "duplicate" && !String(q.status).startsWith("duplicate")) return false;
        if (statusFilter === "quarantined" && q.status !== "quarantined" && q.status !== "broken_or_non_4_choice") return false;
        if (qStr) {
          const hay = `${q.prompt || ""} ${(q.choices || []).join(" ")}`.toLowerCase();
          if (!hay.includes(qStr)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        listHost.appendChild(el("p", { className: "muted", textContent: "No questions match this filter." }));
        return;
      }

      for (const q of filtered) {
        const promptEl = el("div", { className: "res-item-prompt" });
        renderInlineText(promptEl, q.prompt || "");

        const choicesEl = el("ul", { className: "res-choices-list" }, (q.choices || []).map((c, idx) => {
          const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
          const span = el("span");
          renderInlineText(span, c);
          return el("li", { className: "res-choice-row" }, [el("strong", { textContent: `${letter}.` }), span]);
        }));

        const noteParts = [];
        if (q.linkedPracticeId) noteParts.push(`Practice ID: ${q.linkedPracticeId} (${q.linkedPackId || ""})`);
        if (q.correctionNote) noteParts.push(`Correction / Edit Note: ${q.correctionNote}`);
        if (q.quarantineCategory) noteParts.push(`Quarantine Category: ${q.quarantineCategory}`);
        if (q.quarantineReason) noteParts.push(`Reason: ${q.quarantineReason}`);
        if (q.defectNote) noteParts.push(`Source Defect: ${q.defectNote}`);

        const detailsPanel = el("div", { className: "res-answer-panel", hidden: hideNotes }, [
          statusBadge(q),
          ...noteParts.map((t) => el("div", { className: "small", textContent: t })),
          q.linkedPracticeId
            ? el("div", {}, [
                el("a", {
                  className: "btn btn-secondary btn-sm",
                  href: `#/${encodeURIComponent(payload.subject || item.subject || "EE")}`,
                  textContent: "Open Practice →",
                }),
              ])
            : null,
        ]);

        const toggleBtn = hideNotes
          ? el("button", {
              type: "button",
              className: "btn btn-secondary btn-sm",
              textContent: "Reveal Status & Notes",
              onClick: () => {
                detailsPanel.hidden = !detailsPanel.hidden;
                toggleBtn.textContent = detailsPanel.hidden ? "Reveal Status & Notes" : "Hide Status & Notes";
              },
            })
          : null;

        listHost.appendChild(
          el("article", { className: "res-item-card" }, [
            el("div", { className: "res-item-head" }, [
              el("span", { className: "small muted", textContent: `${q.gid} · #${q.index} of ${questions.length}` }),
              !hideNotes ? statusBadge(q) : el("span", { className: "res-badge", textContent: "Self-Test Mode" }),
            ]),
            promptEl,
            choicesEl,
            toggleBtn ? el("div", {}, [toggleBtn]) : null,
            detailsPanel,
          ])
        );
      }
    }

    searchInput.addEventListener("input", () => { searchTerm = searchInput.value; renderList(); });
    filterSelect.addEventListener("change", () => { statusFilter = filterSelect.value; renderList(); });
    hideBtn.addEventListener("click", () => {
      hideNotes = !hideNotes;
      hideBtn.setAttribute("aria-pressed", String(hideNotes));
      hideBtn.textContent = hideNotes ? "Answers & Notes: Hidden" : "Answers & Notes: Shown";
      renderList();
    });

    renderList();
  }

  // -------------------- 5. DOCX & Markdown Viewers --------------------
  async function renderDocxViewer(container, item) {
    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item));
    const loading = el("p", { className: "muted", textContent: "Loading Word document…" });
    shell.appendChild(loading);
    container.appendChild(shell);

    const payload = await loadPayload({
      jsonUrl: item.payloadUrl,
      jsUrl: item.payloadJsUrl,
      globalName: "REE_LIB_PAYLOADS",
      key: item.id,
    });
    loading.remove();

    const imgShaByUrl = new Map();
    for (const im of payload.images || []) {
      imgShaByUrl.set(im.blobUrl, im.sha256);
    }

    let showOcr = false;
    const ocrBtn = payload.imageCount > 0
      ? el("button", {
          type: "button",
          className: "btn btn-secondary btn-sm",
          "aria-pressed": "false",
          textContent: "Toggle Scanned Image OCR",
        })
      : null;

    if (ocrBtn) {
      shell.appendChild(el("div", { className: "res-toolbar" }, [ocrBtn]));
    }

    const paper = el("article", { className: "res-doc-paper" });
    shell.appendChild(paper);

    async function renderBody() {
      clearNode(paper);
      for (const blk of payload.blocks || []) {
        if (blk.type === "heading") {
          const h = el("h2");
          renderInlineText(h, blk.text || "");
          paper.appendChild(h);
        } else if (blk.type === "table" && Array.isArray(blk.rows)) {
          const tbl = el("table");
          blk.rows.forEach((row, rIdx) => {
            const tr = el("tr");
            for (const cell of row) {
              const cellEl = el(rIdx === 0 ? "th" : "td");
              renderInlineText(cellEl, String(cell || ""));
              tr.appendChild(cellEl);
            }
            tbl.appendChild(tr);
          });
          paper.appendChild(tbl);
        } else if (blk.type === "paragraph") {
          if (Array.isArray(blk.runs) && blk.runs.length) {
            const p = el("p");
            for (const run of blk.runs) {
              const t = run.text || "";
              if (!t) continue;
              if (run.bold && run.italic) {
                const st = el("strong");
                const em = el("em");
                renderInlineText(em, t);
                st.appendChild(em);
                p.appendChild(st);
              } else if (run.bold) {
                const st = el("strong");
                renderInlineText(st, t);
                p.appendChild(st);
              } else if (run.italic) {
                const em = el("em");
                renderInlineText(em, t);
                p.appendChild(em);
              } else {
                renderInlineText(p, t);
              }
            }
            if (p.childNodes.length) paper.appendChild(p);
          } else if (blk.text) {
            const p = el("p");
            renderInlineText(p, blk.text);
            paper.appendChild(p);
          }

          if (Array.isArray(blk.images) && blk.images.length) {
            const grid = el("div", { className: "res-doc-images" });
            for (const rel of blk.images) {
              const src = resolveAssetUrl(rel);
              const img = el("img", { src, alt: "Embedded document scan", loading: "lazy" });
              img.addEventListener("click", () => openLightbox(src, item.title));
              const card = el("div", { className: "res-doc-img-card" }, [img]);
              if (showOcr) {
                const sha = imgShaByUrl.get(rel);
                const ocrBox = el("pre", { className: "small", textContent: "Loading OCR…" });
                card.appendChild(ocrBox);
                loadOcrForSha(sha).then((ocr) => {
                  if (ocr && Array.isArray(ocr.pages) && ocr.pages[0]) {
                    ocrBox.textContent = ocr.pages[0].text || "(No text detected)";
                  } else {
                    ocrBox.textContent = "(OCR not available yet)";
                  }
                });
              }
              grid.appendChild(card);
            }
            paper.appendChild(grid);
          }
        }
      }
    }

    if (ocrBtn) {
      ocrBtn.addEventListener("click", () => {
        showOcr = !showOcr;
        ocrBtn.setAttribute("aria-pressed", String(showOcr));
        renderBody();
      });
    }

    await renderBody();
  }

  async function renderMarkdownViewer(container, item) {
    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item));
    const loading = el("p", { className: "muted", textContent: "Loading study note…" });
    shell.appendChild(loading);
    container.appendChild(shell);

    const payload = await loadPayload({
      jsonUrl: item.payloadUrl,
      jsUrl: item.payloadJsUrl,
      globalName: "REE_LIB_PAYLOADS",
      key: item.id,
    });
    loading.remove();

    const paper = el("article", { className: "res-doc-paper" });
    const lines = String(payload.markdown || "").replace(/\r\n/g, "\n").split("\n");
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i += 1; continue; }

      if (line.startsWith("```")) {
        const buf = [];
        i += 1;
        while (i < lines.length && !lines[i].startsWith("```")) {
          buf.push(lines[i]);
          i += 1;
        }
        i += 1;
        paper.appendChild(el("pre", {}, [el("code", { textContent: buf.join("\n") })]));
        continue;
      }

      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const h = el(`h${hMatch[1].length}`);
        renderInlineText(h, hMatch[2]);
        paper.appendChild(h);
        i += 1;
        continue;
      }

      if (/^---+$/.test(line.trim())) {
        paper.appendChild(el("hr"));
        i += 1;
        continue;
      }

      if (line.startsWith(">")) {
        const bq = el("blockquote");
        renderInlineText(bq, line.replace(/^>\s?/, ""));
        paper.appendChild(bq);
        i += 1;
        continue;
      }

      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const tbl = el("table");
        const parseRow = (r) => r.replace(/^\|/, "").replace(/\|$/, "").split("|").map((s) => s.trim());
        const headCells = parseRow(line);
        const thead = el("thead");
        const htr = el("tr");
        for (const c of headCells) {
          const th = el("th");
          renderInlineText(th, c);
          htr.appendChild(th);
        }
        thead.appendChild(htr);
        tbl.appendChild(thead);
        const tbody = el("tbody");
        i += 2;
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
          const tr = el("tr");
          for (const c of parseRow(lines[i])) {
            const td = el("td");
            renderInlineText(td, c);
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
          i += 1;
        }
        tbl.appendChild(tbody);
        paper.appendChild(tbl);
        continue;
      }

      if (/^\s*[-*]\s+/.test(line)) {
        const ul = el("ul");
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          const li = el("li");
          renderInlineText(li, lines[i].replace(/^\s*[-*]\s+/, ""));
          ul.appendChild(li);
          i += 1;
        }
        paper.appendChild(ul);
        continue;
      }

      const p = el("p");
      renderInlineText(p, line);
      paper.appendChild(p);
      i += 1;
    }

    shell.appendChild(paper);
  }

  // -------------------- 6. Image / Scan Gallery Viewer --------------------
  async function renderImageViewer(container, item) {
    const allImages = (state.catalog.items || []).filter((it) => it.format === "image");
    const siblings = allImages.filter((it) => it.folder === item.folder);
    const gallery = siblings.length ? siblings : allImages;
    const idx = Math.max(0, gallery.findIndex((it) => it.id === item.id));
    const prevItem = idx > 0 ? gallery[idx - 1] : null;
    const nextItem = idx < gallery.length - 1 ? gallery[idx + 1] : null;

    const pairedMd = (state.catalog.items || []).find(
      (it) => it.format === "markdown" && it.topic === item.topic
    );

    const extra = [];
    if (pairedMd) {
      extra.push(
        el("a", {
          className: "btn btn-secondary btn-sm",
          href: `#/resources/${encodeURIComponent(pairedMd.id)}`,
          textContent: "Paired Reconstructed Exam →",
        })
      );
    }

    const shell = el("div", { className: "res-shell" });
    shell.appendChild(renderViewerHeader(item, extra));

    let zoom = "fit";
    let rot = 0;
    let showOcr = false;

    const zoomSelect = el("select", { className: "res-select", "aria-label": "Image zoom" }, [
      el("option", { value: "fit", textContent: "Fit", selected: true }),
      el("option", { value: "100", textContent: "100%" }),
      el("option", { value: "150", textContent: "150%" }),
      el("option", { value: "200", textContent: "200%" }),
    ]);
    const rotBtn = el("button", { type: "button", className: "btn btn-secondary btn-sm", textContent: "↻ 90°" });
    const ocrBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      "aria-pressed": "false",
      textContent: "OCR Text",
    });

    const toolbar = el("div", { className: "res-toolbar" }, [
      el("div", { className: "res-toolbar-group" }, [
        el("a", {
          className: `btn btn-secondary btn-sm${prevItem ? "" : " is-disabled"}`,
          href: prevItem ? `#/resources/${encodeURIComponent(prevItem.id)}` : "#/resources",
          textContent: "← Prev Scan",
        }),
        el("span", { className: "small muted", textContent: `${idx + 1} / ${gallery.length}` }),
        el("a", {
          className: `btn btn-secondary btn-sm${nextItem ? "" : " is-disabled"}`,
          href: nextItem ? `#/resources/${encodeURIComponent(nextItem.id)}` : "#/resources",
          textContent: "Next Scan →",
        }),
      ]),
      el("div", { className: "res-toolbar-group" }, [zoomSelect, rotBtn, ocrBtn]),
    ]);

    const layout = el("div", { className: "res-pdf-layout" });
    const img = el("img", { src: resolveAssetUrl(item.blobUrl), alt: item.title });
    const stage = el("div", { className: "res-image-stage" }, [img]);
    const ocrDrawer = el("div", { className: "res-drawer", hidden: true });
    layout.append(stage, ocrDrawer);
    shell.append(toolbar, layout);
    container.appendChild(shell);

    function applyTransform() {
      if (zoom === "fit") {
        img.style.maxWidth = "100%";
        img.style.width = "auto";
      } else {
        img.style.maxWidth = "none";
        img.style.width = `${zoom}%`;
      }
      img.style.transform = `rotate(${rot}deg)`;
    }

    zoomSelect.addEventListener("change", () => { zoom = zoomSelect.value; applyTransform(); });
    rotBtn.addEventListener("click", () => { rot = (rot + 90) % 360; applyTransform(); });
    ocrBtn.addEventListener("click", async () => {
      showOcr = !showOcr;
      ocrBtn.setAttribute("aria-pressed", String(showOcr));
      layout.classList.toggle("has-drawer", showOcr);
      ocrDrawer.hidden = !showOcr;
      if (showOcr) {
        clearNode(ocrDrawer);
        ocrDrawer.appendChild(el("h2", { textContent: "Scan OCR Text" }));
        const pre = el("pre", { textContent: "Loading OCR…" });
        ocrDrawer.appendChild(pre);
        const ocr = await loadOcrForSha(item.sha256);
        pre.textContent = ocr && ocr.pages && ocr.pages[0] ? (ocr.pages[0].text || "(No text)") : "(OCR not available yet)";
      }
    });
  }

  // -------------------- Route Dispatcher --------------------
  async function renderResourcesView(containerEl, routeStr) {
    const container = containerEl || document.getElementById("view-resources");
    if (!container) return;
    state.container = container;
    state.route = routeStr || location.hash || "#/resources";

    if (typeof state.activeCleanup === "function") {
      state.activeCleanup();
      state.activeCleanup = null;
    }

    clearNode(container);
    container.appendChild(el("p", { className: "muted", textContent: "Loading resource library…" }));

    let cat;
    try {
      cat = await ensureCatalog();
    } catch (err) {
      clearNode(container);
      container.appendChild(
        el("div", { className: "res-error", textContent: `Failed to load resource library: ${err.message || err}` })
      );
      return;
    }

    if (cat && cat.needsAuth) {
      renderAuthGate(container);
      return;
    }

    const raw = String(state.route).replace(/^#\/resources\/?/, "");
    const [idPart, queryPart] = raw.split("?");
    const resourceId = idPart ? decodeURIComponent(idPart) : "";
    const params = new URLSearchParams(queryPart || "");

    if (!resourceId) {
      renderCatalogBrowser(container);
      return;
    }

    const item = state.byId.get(resourceId);
    if (!item) {
      clearNode(container);
      container.appendChild(
        el("div", { className: "res-shell" }, [
          el("a", { className: "link-back", href: "#/resources", textContent: "← All resources" }),
          el("h1", { textContent: "Resource not found" }),
          el("p", { className: "muted", textContent: `No resource with ID "${resourceId}" exists in the catalog.` }),
        ])
      );
      return;
    }

    clearNode(container);
    try {
      if (item.format === "pdf") await renderPdfViewer(container, item, params);
      else if (item.format === "video") renderVideoViewer(container, item);
      else if (item.format === "anki") await renderAnkiViewer(container, item);
      else if (item.format === "gforms") await renderGFormsViewer(container, item);
      else if (item.format === "docx") await renderDocxViewer(container, item);
      else if (item.format === "markdown") await renderMarkdownViewer(container, item);
      else if (item.format === "image") await renderImageViewer(container, item);
      else {
        container.appendChild(el("p", { className: "muted", textContent: `Unsupported format: ${item.format}` }));
      }
    } catch (err) {
      if (err && err.status === 401) {
        renderAuthGate(container);
        return;
      }
      clearNode(container);
      container.appendChild(
        el("div", { className: "res-shell" }, [
          el("a", { className: "link-back", href: "#/resources", textContent: "← All resources" }),
          el("div", { className: "res-error", textContent: `Error opening resource: ${err.message || err}` }),
        ])
      );
    }
  }

  function openRoute(hash) {
    const h = hash || location.hash || "#/resources";
    return renderResourcesView(document.getElementById("view-resources"), h);
  }

  window.REEResourceLibrary = {
    openRoute,
    renderResourcesView,
    getResourcesForGuide,
    getResourcesForQuestion,
    ensureCatalog,
  };
})();
