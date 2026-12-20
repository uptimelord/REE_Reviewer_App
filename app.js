/* ==========================================================================
   REE Mastery Studio — Application Logic
   Offline-first, XSS-safe DOM rendering (no raw innerHTML on imported data),
   KaTeX math rendering, mastery tracking, and crisp PDF print export.
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PROGRESS = "ree_mastery_progress_v1";
  const STORAGE_PACKS = "ree_custom_packs_v1";
  const STORAGE_SCHEME = "color-scheme";
  const STORAGE_SYNC_KEY = "ree_cloud_sync_key_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const DEFAULT_GOAL = 94;
  const BOARD_START = new Date("2027-04-26T00:00:00+08:00");
  const BOARD_END = new Date("2027-04-27T00:00:00+08:00");
  const activity = window.REEActivity;
  let progressRevision = 0;

  // -------------------- State --------------------
  const state = {
    packs: [],
    progress: {
      questions: {}, // { [qId]: { attempts, correct, lastCorrect, lastChoice, lastSeen } }
      sessions: [],
      activity: {},
      goal: null
    },
    packFilter: "all",
    reviewFilter: "all",
    session: null, // { pack, mode, questions, index, answers, checked, flagged, startedAt, elapsedSec, timerId, paused, submitted }
    tree: null,
    codes: {},
    currentNode: null,
    returnHash: "#/",
    pushedPractice: false,
    pdfScopes: new Map(),
    guides: [],
    currentGuide: null,
    guideObserver: null,
    guideLayout: "notebook",
    guidePage: 0,
    notebook: null,
    guideSize: "normal",
    guideMode: "problem",
    guideHideSolutions: false,
    showAllHistory: false,
    cloud: {
      httpHosted: location.protocol === "http:" || location.protocol === "https:",
      localPortable: false,
      healthChecked: false,
      libraryBound: true,
      apiReachable: false,
      dbBound: false,
      accessCodeRequired: false,
      syncKey: "",
      syncing: false,
      pendingSync: null,
      lastSyncedAt: null,
      lastError: null,
      syncTimer: null
    }
  };

  // -------------------- Safe Storage --------------------
  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      if (key === STORAGE_PROGRESS) {
        showToast("Couldn’t save on this device. Export a backup in Settings before closing.");
      }
      return false;
    }
  }

  // -------------------- Safe Rich Text + KaTeX Renderer --------------------
  // Parses ```code```, $$display math$$, $inline math$, **bold**, and `code`
  // using pure DOM nodes + KaTeX render() — zero raw innerHTML on untrusted text.
  function renderInline(parent, text) {
    if (!text) return;
    const tokenRe = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|\*\*[^*]+\*\*|`[^`]+`)/g;
    let lastIdx = 0;
    let match;

    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const tok = match[0];

      if (tok.startsWith("$$") && tok.endsWith("$$")) {
        const expr = tok.slice(2, -2).trim();
        const div = document.createElement("div");
        renderMathNode(div, expr, true);
        parent.appendChild(div);
      } else if (tok.startsWith("$") && tok.endsWith("$")) {
        const expr = tok.slice(1, -1);
        const span = document.createElement("span");
        renderMathNode(span, expr, false);
        parent.appendChild(span);
      } else if (tok.startsWith("**") && tok.endsWith("**")) {
        const strong = document.createElement("strong");
        renderInline(strong, tok.slice(2, -2));
        parent.appendChild(strong);
      } else if (tok.startsWith("`") && tok.endsWith("`")) {
        const code = document.createElement("code");
        code.textContent = tok.slice(1, -1);
        parent.appendChild(code);
      }
      lastIdx = tokenRe.lastIndex;
    }

    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function renderMathNode(el, expr, displayMode) {
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(expr, el, { displayMode, throwOnError: false });
        return;
      } catch (_) {}
    }
    el.textContent = expr;
  }

  function renderRichText(container, text) {
    container.replaceChildren();
    if (!text) return;

    // Support fenced code blocks ```lang\n...\n``` for programming questions
    const fenceRe = /```[a-zA-Z0-9_+-]*\n([\s\S]*?)```/g;
    let last = 0;
    let m;
    while ((m = fenceRe.exec(text)) !== null) {
      if (m.index > last) {
        appendParagraphs(container, text.slice(last, m.index));
      }
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = m[1].replace(/\n$/, "");
      pre.appendChild(code);
      container.appendChild(pre);
      last = fenceRe.lastIndex;
    }
    if (last < text.length) {
      appendParagraphs(container, text.slice(last));
    }
  }

  function appendParagraphs(container, chunk) {
    const lines = chunk.split(/\n{2,}/);
    lines.forEach((part, idx) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      if (lines.length === 1) {
        renderInline(container, trimmed);
      } else {
        const p = document.createElement("p");
        p.style.margin = idx === 0 ? "0 0 0.5rem" : "0.5rem 0";
        renderInline(p, trimmed);
        container.appendChild(p);
      }
    });
  }

  // -------------------- Toast --------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  // -------------------- Theme / Dark Mode Control --------------------
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const v = localStorage.getItem(STORAGE_SCHEME);
      return v === "light" || v === "dark" ? v : null;
    } catch (_) {
      return null;
    }
  }

  function applyScheme(value) {
    // value: "system" | "light" | "dark"
    try {
      if (value === "light" || value === "dark") {
        localStorage.setItem(STORAGE_SCHEME, value);
        themeMeta.content = value;
      } else {
        localStorage.removeItem(STORAGE_SCHEME);
        themeMeta.content = "light dark";
      }
    } catch (_) {
      themeMeta.content = value === "light" || value === "dark" ? value : "light dark";
    }
    syncThemeUI();
  }

  function syncThemeUI() {
    const stored = getStoredScheme();
    const effective = stored ?? "system";
    const sysLabel = document.getElementById("theme-system-label");
    if (sysLabel) {
      sysLabel.textContent = `System (Currently ${darkMQ.matches ? "dark" : "light"})`;
    }
    document.querySelectorAll('input[name="theme-scheme"]').forEach((r) => {
      r.checked = r.value === effective;
    });
  }

  darkMQ.addEventListener("change", syncThemeUI);
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_SCHEME) {
      themeMeta.content = getStoredScheme() ?? "light dark";
      syncThemeUI();
    } else if (e.key === STORAGE_PROGRESS) {
      loadProgress();
      refreshStudy();
    }
  });

  // -------------------- Dialog Light-Dismiss Fallback --------------------
  function initDialogEnhancements() {
    document.querySelectorAll("dialog").forEach((dialog) => {
      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
      });
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, dialog); });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }
  }

  // -------------------- Pack Loading & Validation --------------------
  function validatePack(obj) {
    if (!obj || typeof obj !== "object") throw new Error("JSON must be an object.");
    if (!obj.title || typeof obj.title !== "string") throw new Error("Missing pack 'title'.");
    if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
      throw new Error("Pack must include a non-empty 'questions' array.");
    }
    const id = (obj.id && String(obj.id).trim()) || "custom_" + Date.now();
    const cleanedQuestions = obj.questions.map((q, idx) => {
      if (!q || typeof q.prompt !== "string" || !Array.isArray(q.choices) || q.choices.length < 2) {
        throw new Error(`Question #${idx + 1} is missing 'prompt' or valid 'choices'.`);
      }
      const ansIdx = Number(q.answerIndex);
      if (!Number.isInteger(ansIdx) || ansIdx < 0 || ansIdx >= q.choices.length) {
        throw new Error(`Question #${idx + 1} has invalid 'answerIndex'.`);
      }
      return {
        id: q.id ? String(q.id) : `${id}_q${idx + 1}`,
        number: idx + 1,
        subtopic: String(q.subtopic || "General"),
        category: String(q.category || "Practice"),
        twistType: String(q.twistType || "Standard"),
        sourceTag: String(q.sourceTag || "In Notes/Handouts"),
        prompt: String(q.prompt),
        choices: q.choices.map(String),
        answerIndex: ansIdx,
        solution: String(q.solution || "No solution provided."),
        calculatorTip: String(q.calculatorTip || ""),
        trap: String(q.trap || ""),
        path: Array.isArray(q.path)
          ? q.path.map((p) => String(p).trim()).filter(Boolean)
          : null
      };
    });

    const codes = {};
    if (obj.codes && typeof obj.codes === "object") {
      for (const [k, v] of Object.entries(obj.codes)) codes[String(k)] = String(v);
    }

    return {
      id,
      title: String(obj.title),
      shortTitle: String(obj.shortTitle || obj.title),
      subject: String(obj.subject || "Uploaded Sets"),
      weekTag: String(obj.weekTag || ""),
      mockExam: obj.mockExam ? String(obj.mockExam) : null,
      codes,
      recommendedMinutes: Number(obj.recommendedMinutes) || Math.max(10, Math.round(cleanedQuestions.length * 1.75)),
      description: String(obj.description || `${cleanedQuestions.length} multiple-choice practice items.`),
      isCustom: Boolean(obj.isCustom),
      questions: cleanedQuestions
    };
  }

  function loadAllPacks() {
    const builtins = (window.REE_BUILTIN_PACKS || []).map((p) => ({ ...validatePack(p), isCustom: false }));
    const customs = safeGet(STORAGE_PACKS, [])
      .map((p) => {
        try { return { ...validatePack(p), isCustom: true }; }
        catch (_) { return null; }
      })
      .filter(Boolean);

    const byId = new Map();
    builtins.forEach((p) => byId.set(p.id, p));
    customs.forEach((p) => byId.set(p.id, p));
    state.packs = Array.from(byId.values());
  }

  function remapChoiceIdx(qId, idx) {
    if (idx === null || idx === undefined) return idx;
    const n = Number(idx);
    const remaps = window.REE_CHOICE_REMAPS_V1;
    const perm = remaps && remaps[qId];
    if (Array.isArray(perm) && n >= 0 && n < perm.length) return perm[n];
    return n;
  }

  function remapChoiceIdxV2(qId, idx) {
    if (idx === null || idx === undefined) return idx;
    const n = Number(idx);
    const remaps = window.REE_CHOICE_REMAPS_V2;
    const perm = remaps && remaps[qId];
    if (Array.isArray(perm) && n >= 0 && n < perm.length) return perm[n];
    return n;
  }

  function migrateSessionChoiceRemaps(sess) {
    if (!sess || typeof sess !== "object") return false;
    let changed = false;
    if (!sess.choiceRemapV1) {
      if (!Array.isArray(sess.items) || sess.items.length === 0) {
        sess.choiceRemapV1 = 1;
      } else {
        const alreadyV2 = sess.items.some((it) => it && Number(it.v) >= 2);
        if (!alreadyV2) {
          for (const it of sess.items) {
            if (!it || !it.id) continue;
            if (it.choice !== null && it.choice !== undefined) {
              const next = remapChoiceIdx(it.id, it.choice);
              if (next !== it.choice) {
                it.choice = next;
                changed = true;
              }
            }
            it.v = 2;
          }
        }
        sess.choiceRemapV1 = 1;
      }
    }
    if (!sess.choiceRemapV2) {
      if (Array.isArray(sess.items) && sess.items.length > 0) {
        const remapsV2 = window.REE_CHOICE_REMAPS_V2;
        for (const it of sess.items) {
          if (!it || !it.id || Number(it.v || 0) >= 3) continue;
          if (remapsV2 && it.choice !== null && it.choice !== undefined) {
            const next = remapChoiceIdxV2(it.id, it.choice);
            if (next !== it.choice) {
              it.choice = next;
              changed = true;
            }
          }
          it.v = 3;
        }
      }
      sess.choiceRemapV2 = 1;
    }
    return changed;
  }

  function migrateProgressChoiceRemaps(prog, opts) {
    if (!prog || typeof prog !== "object") return false;
    const fromCloud = Boolean(opts && opts.fromCloud);
    let changed = false;
    const remaps = window.REE_CHOICE_REMAPS_V1;
    const remapsV2 = window.REE_CHOICE_REMAPS_V2;

    if (Array.isArray(prog.sessions)) {
      for (const sess of prog.sessions) {
        if (migrateSessionChoiceRemaps(sess)) changed = true;
      }
    }

    let qAns = null;
    const getQAns = () => {
      if (qAns) return qAns;
      qAns = new Map();
      for (const pack of state.packs) {
        for (const q of pack.questions) {
          if (!qAns.has(q.id)) qAns.set(q.id, q.answerIndex);
        }
      }
      return qAns;
    };

    if (prog.questions && typeof prog.questions === "object" && remaps) {
      if (!fromCloud && !prog.choiceRemapV1) {
        for (const [qId, rec] of Object.entries(prog.questions)) {
          if (!rec || rec.lastChoice === null || rec.lastChoice === undefined) continue;
          const next = remapChoiceIdx(qId, rec.lastChoice);
          if (next !== rec.lastChoice) {
            rec.lastChoice = next;
            changed = true;
          }
        }
      } else if (fromCloud) {
        // Cloud D1 omits top-level choiceRemapV1; only fix unmistakable pre-overhaul records without double-remapping.
        const ansMap = getQAns();
        for (const [qId, rec] of Object.entries(prog.questions)) {
          if (!rec || rec.lastChoice === null || rec.lastChoice === undefined) continue;
          const ans = ansMap.get(qId);
          if (ans !== undefined && rec.lastCorrect === true && Number(rec.lastChoice) !== ans) {
            const next = remapChoiceIdx(qId, rec.lastChoice);
            if (next === ans) {
              rec.lastChoice = next;
              changed = true;
            }
          }
        }
      }
    }

    if (prog.questions && typeof prog.questions === "object" && remapsV2) {
      if (!fromCloud && !prog.choiceRemapV2) {
        for (const [qId, rec] of Object.entries(prog.questions)) {
          if (!rec || rec.lastChoice === null || rec.lastChoice === undefined) continue;
          const next = remapChoiceIdxV2(qId, rec.lastChoice);
          if (next !== rec.lastChoice) {
            rec.lastChoice = next;
            changed = true;
          }
        }
      } else if (fromCloud) {
        const ansMap = getQAns();
        for (const [qId, rec] of Object.entries(prog.questions)) {
          if (!rec || rec.lastChoice === null || rec.lastChoice === undefined) continue;
          const ans = ansMap.get(qId);
          if (ans !== undefined && rec.lastCorrect === true && Number(rec.lastChoice) !== ans) {
            const next = remapChoiceIdxV2(qId, rec.lastChoice);
            if (next === ans) {
              rec.lastChoice = next;
              changed = true;
            }
          }
        }
      }
    }

    if (!prog.choiceRemapV1) {
      prog.choiceRemapV1 = 1;
      changed = true;
    }
    if (!prog.choiceRemapV2) {
      prog.choiceRemapV2 = 1;
      changed = true;
    }
    return changed;
  }

  function restoreProgress(saved, fromCloud = false) {
    const goal = saved.goal;
    const progress = {
      questions: saved.questions || {},
      sessions: Array.isArray(saved.sessions) ? saved.sessions : [],
      goal: Number.isFinite(goal?.percent) && goal.percent >= 1 && goal.percent <= 100 &&
        Number.isSafeInteger(goal.updatedAt) ? { percent: goal.percent, updatedAt: goal.updatedAt } : null,
      ...(saved.choiceRemapV1 ? { choiceRemapV1: saved.choiceRemapV1 } : {}),
      ...(saved.choiceRemapV2 ? { choiceRemapV2: saved.choiceRemapV2 } : {})
    };
    progress.activity = activity.restore({ ...progress, activity: saved.activity });
    const migrated = migrateProgressChoiceRemaps(progress, { fromCloud });
    state.progress = progress;
    return migrated || !saved.activity;
  }

  function loadProgress() {
    const saved = safeGet(STORAGE_PROGRESS, null);
    progressRevision++;
    if (saved?.questions && typeof saved.questions === "object") {
      if (restoreProgress(saved)) safeSet(STORAGE_PROGRESS, state.progress);
    } else restoreProgress({});
  }

  function saveProgress(opts) {
    progressRevision++;
    const saved = safeSet(STORAGE_PROGRESS, state.progress);
    if (!opts || opts.skipCloud !== true) {
      scheduleCloudSync({ immediate: Boolean(opts && opts.syncImmediate) });
    }
    return saved;
  }

  function recordQuestionAttempt(qId, choiceIdx, isCorrect, submittedAt = null) {
    const when = submittedAt || new Date();
    const prev = state.progress.questions[qId] || { attempts: 0, correct: 0 };
    state.progress.questions[qId] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      lastChoice: choiceIdx,
      lastSeen: when.toISOString()
    };
    // An unanswered exam item affects the score but isn't practice activity.
    if (choiceIdx != null) activity.record(state.progress.activity, qId, Number(isCorrect), when);
    // A full submission saves the complete batch together with its scorecard.
    if (!submittedAt) saveProgress();
  }

  function getAllQuestionsFlat() {
    const out = [];
    for (const pack of state.packs) {
      for (const q of pack.questions) {
        out.push({ ...q, packId: pack.id, packTitle: pack.shortTitle, weekTag: pack.weekTag });
      }
    }
    return out;
  }

  function getMissedQuestions() {
    const out = [];
    for (const pack of state.packs) {
      for (const q of pack.questions) {
        const rec = state.progress.questions[q.id];
        if (rec && rec.attempts > 0 && rec.lastCorrect === false) {
          out.push({ ...q, packId: pack.id, packTitle: pack.shortTitle, weekTag: pack.weekTag });
        }
      }
    }
    return out;
  }

  // -------------------- Subject → Topic → Subtopic Tree --------------------
  const SUBJECT_ORDER = ["Mathematics", "ESAS", "EE Professional Subjects"];
  const PRC_SUBJECTS = [
    { key: "Mathematics", short: "Math", weight: 0.25, weightLabel: "25%" },
    { key: "ESAS", short: "ESAS", weight: 0.30, weightLabel: "30%" },
    { key: "EE Professional Subjects", short: "EE", weight: 0.45, weightLabel: "45%" }
  ];
  const SUBJECT_FULL = {
    "Mathematics": "Mathematics",
    "ESAS": "Engineering Sciences & Allied Subjects",
    "EE Professional Subjects": "Electrical Engineering Professional Subjects"
  };
  const GUIDE_SUBJECT_ORDER = ["ESAS", "Mathematics", "EE Professional Subjects"];
  const TOPIC_GUIDE_MAP = {
    "Computer Programming & Logic Circuits": "esas-09",
    "Engineering Economics 1": "esas-06-07",
    "Engineering Economics 2": "esas-06-07",
    "Chemistry": "esas-01-03",
    "Physics 1": "esas-01-03",
    "Physics 2": "esas-01-03",
    "Engineering Data Analysis": "math-eda",
    "Numerical Methods": "math-numerical",
    "Engineering Electromagnetism 1": "ee-01",
    "DC & AC Circuits, Transients & Polyphase": "ee-02-05",
    "DC Machines, Transformers & AC Machinery": "ee-06-07",
    "Apparatus, Protection & ETDS": "ee-08-09",
    "Illumination, PEC & Power Laws": "ee-10",
    "Instrumentation, Feedback Control & Research Methods": "ee-ic-ctrl-res",
    "Electronics, Industrial Electronics & Communications": "ee-elec-comms",
    "Thermodynamics & Fluid Mechanics": "esas-03-08",
    "Engineering Mechanics & Strength of Materials": "esas-04-05",
    "EE Laws, Safety, Management & Material Science": "esas-09-10",
    "Algebra, Trigonometry & Geometry": "math-01-05",
    "Differential & Integral Calculus": "math-06-07",
    "Differential Equations, Advanced & Discrete Math": "math-08-10"
  };
  const EXTRA_TOPIC_ORDER = [
    "Cold Mixed Drills (No Hints)",
    "G-Forms Past Boards & Terms",
    "Past Board Exams (2024–2026)",
    "Telegram Terms & Anki Bank",
    "Telegram Preboards & High-Yield Terms"
  ];
  const PAST_BOARD_SUBTOPIC_ORDER = [
    "April 2026 Board",
    "August 2025 Board",
    "August 2024 EE",
    "April 2024 ESAS",
    "2019–2022 Past Boards"
  ];
  const PATH_SEP = "\u001f";

  function loadAllGuides() {
    state.guides = Array.isArray(window.REE_STUDY_GUIDES) ? window.REE_STUDY_GUIDES : [];
    try {
      const layout = localStorage.getItem("ree_guide_layout");
      if (layout === "continuous" || layout === "single") state.guideLayout = layout;
      const savedSize = localStorage.getItem("ree_guide_size");
      if (savedSize === "normal" || savedSize === "large") state.guideSize = savedSize;
      const savedMode = localStorage.getItem("ree_guide_mode");
      if (savedMode === "problem" || savedMode === "reference") state.guideMode = savedMode;
    } catch (_) {}
  }

  function syncTopNav(section) {
    document.querySelectorAll(".top-nav-link").forEach((a) => {
      const active = a.dataset.nav === section;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function questionPath(q, pack) {
    if (Array.isArray(q.path) && q.path.length >= 2) return q.path;
    return [pack.subject || "Uploaded Sets", pack.shortTitle || pack.title, q.subtopic || "General"];
  }

  function makeNode(label, path) {
    return { label, path, children: new Map(), questions: [], code: null };
  }

  function buildTree() {
    const root = makeNode("Home", []);
    const codes = {};
    for (const pack of state.packs) {
      for (const [k, v] of Object.entries(pack.codes || {})) {
        if (v) codes[k] = v;
      }
    }
    for (const pack of state.packs) {
      for (const q of pack.questions) {
        const path = questionPath(q, pack);
        const qq = { ...q, path, packId: pack.id, packTitle: pack.shortTitle };
        root.questions.push(qq);
        let node = root;
        path.forEach((seg, i) => {
          if (!node.children.has(seg)) {
            const child = makeNode(seg, path.slice(0, i + 1));
            child.code = codes[seg] || null;
            node.children.set(seg, child);
          }
          node = node.children.get(seg);
          node.questions.push(qq);
        });
      }
    }
    state.codes = codes;
    state.tree = root;
    return root;
  }

  function sortedChildren(node) {
    const kids = Array.from(node.children.values());
    if (node.path.length === 0) {
      const rank = (n) => {
        const i = SUBJECT_ORDER.indexOf(n.label);
        return i === -1 ? 99 : i;
      };
      return kids.sort((a, b) => rank(a) - rank(b));
    }
    if (node.path.length === 1) {
      const tier = (n) => {
        if (EXTRA_TOPIC_ORDER.includes(n.label)) return 1;
        return n.code ? 0 : 2;
      };
      return kids.sort((a, b) => {
        const ta = tier(a);
        const tb = tier(b);
        if (ta !== tb) return ta - tb;
        if (ta === 0) return a.code.localeCompare(b.code, undefined, { numeric: true });
        if (ta === 1) return EXTRA_TOPIC_ORDER.indexOf(a.label) - EXTRA_TOPIC_ORDER.indexOf(b.label);
        return 0;
      });
    }
    if (node.path.length === 2 && node.label === "Past Board Exams (2024–2026)") {
      const rank = (n) => {
        const i = PAST_BOARD_SUBTOPIC_ORDER.indexOf(n.label);
        return i === -1 ? 99 : i;
      };
      return kids.sort((a, b) => rank(a) - rank(b));
    }
    return kids.sort((a, b) => {
      if (a.code && b.code) return a.code.localeCompare(b.code, undefined, { numeric: true });
      if (a.code) return -1;
      if (b.code) return 1;
      return 0;
    });
  }

  function isLeaf(node) {
    return node.children.size === 0;
  }

  function countLeaves(node) {
    if (isLeaf(node)) return 1;
    let n = 0;
    for (const c of node.children.values()) n += countLeaves(c);
    return n;
  }

  function nodeStats(questions) {
    let mastered = 0;
    let missed = 0;
    for (const q of questions) {
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) continue;
      if (rec.lastCorrect) mastered++;
      else missed++;
    }
    return { total: questions.length, mastered, missed };
  }

  function plural(n, word) {
    return `${n} ${word}${n === 1 ? "" : "s"}`;
  }

  function nodeKey(node) {
    return "node::" + node.path.join(PATH_SEP);
  }

  function findNodeByPath(path) {
    let node = state.tree || buildTree();
    for (const seg of path) {
      const next = node.children.get(seg);
      if (!next) return null;
      node = next;
    }
    return node;
  }

  function minutesFor(n) {
    return Math.max(5, Math.round(n * 1.7));
  }

  function scopePack(id, title, subject, questions, minutes) {
    return {
      id,
      title,
      shortTitle: title,
      subject,
      recommendedMinutes: minutes || minutesFor(questions.length),
      questions: questions.map((q, i) => ({ ...q, number: i + 1 }))
    };
  }

  function nodeTitle(node) {
    return node.code ? `${node.code}: ${node.label}` : node.label;
  }

  function getUnseenQuestions(questions) {
    const seen = new Set();
    const out = [];
    for (const q of questions || []) {
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) out.push(q);
    }
    return out;
  }

  function unseenNodePack(node, unseenQs) {
    const subject = node.path.length > 1
      ? node.path.slice(0, -1).join(" › ")
      : (SUBJECT_FULL[node.label] || node.label);
    return scopePack(
      `${nodeKey(node)}::unseen`,
      `${nodeTitle(node)} — Unseen`,
      subject,
      unseenQs
    );
  }

  function nodePack(node) {
    const subject = node.path.length > 1
      ? node.path.slice(0, -1).join(" › ")
      : (SUBJECT_FULL[node.label] || node.label);
    return scopePack(nodeKey(node), nodeTitle(node), subject, node.questions);
  }

  function getMockExams() {
    const mocks = new Map();
    for (const pack of state.packs) {
      if (!pack.mockExam) continue;
      if (!mocks.has(pack.mockExam)) {
        const [title, date] = pack.mockExam.split(" · ");
        mocks.set(pack.mockExam, { name: pack.mockExam, title: title || pack.mockExam, date: date || "", packs: [] });
      }
      mocks.get(pack.mockExam).packs.push(pack);
    }
    for (const mock of mocks.values()) {
      mock.questions = [];
      mock.minutes = 0;
      for (const pack of mock.packs) {
        mock.minutes += pack.recommendedMinutes;
        for (const q of pack.questions) {
          mock.questions.push({ ...q, path: questionPath(q, pack), packId: pack.id, packTitle: pack.shortTitle });
        }
      }
      const codeSet = new Set();
      for (const q of mock.questions) {
        const topic = q.path[1];
        if (topic && state.codes && state.codes[topic]) codeSet.add(state.codes[topic]);
      }
      mock.codes = Array.from(codeSet).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    }
    return Array.from(mocks.values());
  }

  function mockPack(mock) {
    return scopePack(`mock::${mock.name}`, `${mock.title} — Mock Exam`, mock.codes.join(", ") || "Mock exam", mock.questions, mock.minutes);
  }

  function missedPack() {
    const missed = getMissedQuestions();
    return scopePack("missed_queue", "Review Mistakes", "Targeted review", missed, Math.max(10, missed.length * 2));
  }

  // -------------------- Views & Hash Routing --------------------
  function showView(name) {
    const target = document.getElementById(`view-${name}`);
    const changed = !target.classList.contains("is-active");
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-active", v === target));
    if (changed) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function hashFor(path) {
    return "#/" + path.map(encodeURIComponent).join("/");
  }

  function parseHash(h) {
    const raw = String(h || "").replace(/^#\/?/, "");
    if (!raw) return [];
    return raw.split("/").map((s) => {
      try { return decodeURIComponent(s); } catch (_) { return s; }
    });
  }

  function hasUnsavedWork() {
    const s = state.session;
    return Boolean(s && !s.submitted && s.answers.some((a, i) => a !== null && !s.checked[i]));
  }

  function route() {
    const h = location.hash || "#/";
    if (h === "#/practice") {
      if (!state.session) {
        location.replace("#/");
        return;
      }
      disconnectGuideReader();
      syncTopNav("study");
      showView("practice");
      return;
    }

    if (state.session && document.getElementById("view-practice").classList.contains("is-active")) {
      if (hasUnsavedWork() && !window.confirm("Leave this drill? Answers you haven't checked or submitted won't be saved.")) {
        location.hash = "#/practice";
        return;
      }
      stopTimer();
      closeSheetDrawer();
      state.session = null;
      state.pushedPractice = false;
    }

    if (h === "#/resources" || h.startsWith("#/resources/")) {
      if (!isResourcesLibraryAvailable()) {
        location.replace("#/");
        return;
      }
      disconnectGuideReader();
      state.currentGuide = null;
      state.returnHash = h;
      syncTopNav("resources");
      showView("resources");
      if (window.REEResourceLibrary && typeof window.REEResourceLibrary.openRoute === "function") {
        window.REEResourceLibrary.openRoute(h);
      }
      return;
    }

    if (h === "#/guides" || h.startsWith("#/guides/")) {
      state.returnHash = h;
      syncTopNav("guides");
      const guideId = h.startsWith("#/guides/") ? decodeURIComponent(h.slice("#/guides/".length)) : "";
      if (guideId) renderGuidePaper(guideId);
      else renderGuidesIndex();
      showView("guides");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    disconnectGuideReader();
    state.currentGuide = null;
    state.returnHash = h;
    syncTopNav("study");
    renderStudy(parseHash(h));
    showView("study");
  }

  function leavePractice() {
    if (state.pushedPractice) history.back();
    else location.hash = state.returnHash || "#/";
  }

  function refreshStudy() {
    if (document.getElementById("view-study").classList.contains("is-active")) {
      renderStudy(parseHash(location.hash));
    } else {
      buildTree();
    }
  }

  // -------------------- Study Rendering --------------------
  function renderStudy(path) {
    const root = buildTree();
    let node = root;
    for (const seg of path) {
      const next = node.children.get(seg);
      if (!next) break;
      node = next;
    }
    state.currentNode = node;
    const isRoot = node.path.length === 0;
    document.getElementById("view-study").classList.toggle("is-home", isRoot);

    renderCrumbs(node);

    const actions = document.getElementById("study-actions");
    const body = document.getElementById("study-body");
    const selectedDay = body.querySelector('.activity-day[aria-pressed="true"]:not([aria-current])')?.dataset.day;
    actions.replaceChildren();
    body.replaceChildren();
    if (isRoot) {
      renderHome(body, root, actions, selectedDay);
      return;
    }

    const st = nodeStats(node.questions);
    document.getElementById("study-eyebrow").textContent =
      node.code || (node.path.length === 1 ? (SUBJECT_FULL[node.label] || "Subject") : node.path[node.path.length - 2]);
    document.getElementById("study-heading").textContent = node.label;

    let meta;
    if (!isLeaf(node)) {
      const scopeWord = node.path.length === 1 ? "topic" : "subtopic";
      const scopeCount = node.path.length === 1 ? node.children.size : countLeaves(node);
      meta = `${plural(st.total, "question")} across ${plural(scopeCount, scopeWord)} · ${st.mastered} mastered`;
    } else {
      meta = `${plural(st.total, "question")} · ${st.mastered} mastered`;
    }
    if (st.missed > 0) meta += ` · ${st.missed} to review`;
    document.getElementById("study-meta").textContent = meta;

    if (st.total > 0) {
      const unseen = getUnseenQuestions(node.questions);
      if (unseen.length > 0 && unseen.length < st.total) {
        actions.append(
          makeButton(`Practice unseen (${unseen.length})`, "btn btn-primary", () =>
            startSession(unseenNodePack(node, unseen), "tutor")
          ),
          makeButton("Practice all", "btn btn-secondary", () => startSession(nodePack(node), "tutor")),
          makeButton("Timed exam", "btn btn-secondary", () => startSession(nodePack(node), "exam"))
        );
      } else {
        actions.append(
          makeButton("Practice", "btn btn-primary", () => startSession(nodePack(node), "tutor")),
          makeButton("Timed exam", "btn btn-secondary", () => startSession(nodePack(node), "exam"))
        );
      }
      const matchingGuideId = TOPIC_GUIDE_MAP[node.label];
      if (matchingGuideId && state.guides.some((g) => g.id === matchingGuideId)) {
        const readLink = document.createElement("a");
        readLink.className = "btn btn-ghost";
        readLink.href = `#/guides/${encodeURIComponent(matchingGuideId)}`;
        readLink.textContent = "Study guide";
        actions.appendChild(readLink);
      }
      actions.appendChild(makeButton("Print", "btn btn-ghost", () => openPdfModal(nodeKey(node))));
    }

    renderNodeChildren(body, node);
  }

  function renderCrumbs(node) {
    const nav = document.getElementById("study-crumbs");
    const ol = nav.querySelector("ol");
    ol.replaceChildren();
    nav.hidden = node.path.length === 0;
    if (nav.hidden) return;

    const addCrumb = (label, href, current) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (current) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      ol.appendChild(li);
    };
    addCrumb("Home", "#/", false);
    node.path.forEach((seg, i) => {
      addCrumb(seg, hashFor(node.path.slice(0, i + 1)), i === node.path.length - 1);
    });
  }

  function listLabel(text, metaText, actionBtn) {
    const head = document.createElement("div");
    head.className = "list-label";
    const h = document.createElement("h2");
    h.textContent = text;
    head.appendChild(h);
    if (metaText) {
      const m = document.createElement("span");
      m.className = "list-label-meta";
      m.textContent = metaText;
      head.appendChild(m);
    }
    if (actionBtn) head.appendChild(actionBtn);
    return head;
  }

  function makeMeter(st) {
    const wrap = document.createElement("span");
    wrap.className = "row-progress";
    const meter = document.createElement("span");
    meter.className = "meter";
    meter.setAttribute("aria-hidden", "true");
    const fill = document.createElement("span");
    const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
    fill.style.width = `${pct}%`;
    meter.appendChild(fill);
    const txt = document.createElement("span");
    txt.className = "row-pct";
    txt.textContent = `${st.mastered}/${st.total}`;
    txt.setAttribute("aria-label", `${st.mastered} of ${st.total} mastered`);
    wrap.append(meter, txt);
    return wrap;
  }

  function rowMain(title, code, subText) {
    const main = document.createElement("span");
    main.className = "row-main";
    const t = document.createElement("span");
    t.className = "row-title";
    t.textContent = title;
    if (code) {
      const c = document.createElement("span");
      c.className = "code";
      c.textContent = code;
      t.appendChild(c);
    }
    const sub = document.createElement("span");
    sub.className = "row-sub";
    sub.textContent = subText;
    main.append(t, sub);
    return main;
  }

  function buildNavRow(node, subtitle) {
    const a = document.createElement("a");
    a.className = "row";
    a.href = hashFor(node.path);
    const st = nodeStats(node.questions);
    const childWord = node.path.length === 1 ? "topic" : "subtopic";
    const childCount = node.path.length === 1 ? node.children.size : countLeaves(node);
    let sub = `${plural(childCount, childWord)} · ${plural(st.total, "question")}`;
    if (subtitle) sub = `${subtitle} · ${sub}`;
    a.appendChild(rowMain(node.label, node.code, sub));
    a.appendChild(makeMeter(st));
    const chev = document.createElement("span");
    chev.className = "row-chevron";
    chev.setAttribute("aria-hidden", "true");
    chev.textContent = "›";
    a.appendChild(chev);
    return a;
  }

  function buildLeafRow(node) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "row row-leaf";
    const st = nodeStats(node.questions);
    let sub = plural(st.total, "question");
    if (st.missed > 0) sub += ` · ${st.missed} to review`;
    btn.appendChild(rowMain(node.label, null, sub));
    btn.appendChild(makeMeter(st));
    const act = document.createElement("span");
    act.className = "row-action";
    act.textContent = "Practice";
    btn.appendChild(act);
    btn.addEventListener("click", () => startSession(nodePack(node), "tutor"));
    return btn;
  }

  function rowList() {
    const div = document.createElement("div");
    div.className = "row-list";
    return div;
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function computeBoardReadiness(root) {
    const subjects = [];
    const weakTopics = [];

    for (const meta of PRC_SUBJECTS) {
      const node = root.children.get(meta.key) || null;
      const qs = node ? node.questions : [];
      const st = nodeStats(qs);
      const attempted = st.mastered + st.missed;
      const masteryPct = st.total > 0 ? (st.mastered / st.total) * 100 : 0;
      const accPct = attempted > 0 ? (st.mastered / attempted) * 100 : null;

      subjects.push({
        ...meta,
        node,
        total: st.total,
        mastered: st.mastered,
        missed: st.missed,
        attempted,
        masteryPct,
        accPct
      });

      if (node) {
        for (const topicNode of node.children.values()) {
          const tst = nodeStats(topicNode.questions);
          if (tst.total === 0) continue;
          const tAttempted = tst.mastered + tst.missed;
          const tMasteryPct = (tst.mastered / tst.total) * 100;
          const tAccPct = tAttempted > 0 ? (tst.mastered / tAttempted) * 100 : null;
          if (tst.missed > 0 && tAccPct < 90) {
            weakTopics.push({
              node: topicNode,
              subjectShort: meta.short,
              weight: meta.weight,
              hasCode: Boolean(topicNode.code),
              total: tst.total,
              missed: tst.missed,
              masteryPct: tMasteryPct,
              accPct: tAccPct
            });
          }
        }
      }
    }

    const weightedMastery = subjects.reduce((sum, s) => sum + s.weight * s.masteryPct, 0);
    const totalAttempted = subjects.reduce((sum, s) => sum + s.attempted, 0);
    const attemptedSubjs = subjects.filter((s) => s.attempted > 0);
    const attemptedWeightSum = attemptedSubjs.reduce((sum, s) => sum + s.weight, 0);
    const weightedAccuracy = attemptedWeightSum > 0
      ? attemptedSubjs.reduce((sum, s) => sum + s.weight * s.accPct, 0) / attemptedWeightSum
      : null;

    weakTopics.sort((a, b) => {
      if (a.accPct !== b.accPct) return a.accPct - b.accPct;
      if (a.missed !== b.missed) return b.missed - a.missed;
      if (a.masteryPct !== b.masteryPct) return a.masteryPct - b.masteryPct;
      if (a.hasCode !== b.hasCode) return (b.hasCode ? 1 : 0) - (a.hasCode ? 1 : 0);
      if (a.weight !== b.weight) return b.weight - a.weight;
      return b.total - a.total;
    });

    return {
      subjects,
      weightedMastery,
      weightedAccuracy,
      totalAttempted,
      weakestTopic: weakTopics.length > 0 ? weakTopics[0] : null
    };
  }

  function weakestDrillPack(root, targetCount = 25) {
    const all = root.questions || [];
    const seen = new Set();
    const unique = [];
    for (const q of all) {
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      unique.push(q);
    }

    const cap = Math.min(targetCount, unique.length);
    const missed = [];
    const unattemptedBySubj = {
      "EE Professional Subjects": [],
      "ESAS": [],
      "Mathematics": [],
      "_other": []
    };
    const masteredBySubj = {
      "EE Professional Subjects": [],
      "ESAS": [],
      "Mathematics": [],
      "_other": []
    };

    for (const q of unique) {
      const rec = state.progress.questions[q.id];
      const subj = q.path && q.path[0] && unattemptedBySubj[q.path[0]] ? q.path[0] : "_other";
      if (!rec || rec.attempts === 0) {
        unattemptedBySubj[subj].push(q);
      } else if (rec.lastCorrect === false) {
        missed.push(q);
      } else {
        masteredBySubj[subj].push(q);
      }
    }

    // Prioritize missed items (lowest historical accuracy first, random tie-break)
    const shuffledMissed = shuffleArray(missed).sort((a, b) => {
      const ra = state.progress.questions[a.id];
      const rb = state.progress.questions[b.id];
      const accA = ra && ra.attempts ? ra.correct / ra.attempts : 0;
      const accB = rb && rb.attempts ? rb.correct / rb.attempts : 0;
      return accA - accB;
    });

    const selected = [];
    const picked = new Set();
    const takeFrom = (arr, limit) => {
      let taken = 0;
      for (const q of arr) {
        if (taken >= limit || selected.length >= cap) break;
        if (picked.has(q.id)) continue;
        picked.add(q.id);
        selected.push(q);
        taken++;
      }
    };

    // 1. Missed items first
    takeFrom(shuffledMissed, cap);

    // 2. Unattempted items weighted toward EE (45%), ESAS (30%), Math (25%)
    const pullWeighted = (buckets) => {
      const rem = cap - selected.length;
      if (rem <= 0) return;
      const qEE = Math.round(rem * 0.45);
      const qESAS = Math.round(rem * 0.30);
      const qMath = Math.max(0, rem - qEE - qESAS);

      const eePool = shuffleArray(buckets["EE Professional Subjects"]);
      const esasPool = shuffleArray(buckets["ESAS"]);
      const mathPool = shuffleArray(buckets["Mathematics"]);
      const otherPool = shuffleArray(buckets["_other"]);

      takeFrom(eePool, qEE);
      takeFrom(esasPool, qESAS);
      takeFrom(mathPool, qMath);

      // Spillover in PRC weight priority if any subject pool had fewer items than its quota
      if (selected.length < cap) takeFrom(eePool, cap - selected.length);
      if (selected.length < cap) takeFrom(esasPool, cap - selected.length);
      if (selected.length < cap) takeFrom(mathPool, cap - selected.length);
      if (selected.length < cap) takeFrom(otherPool, cap - selected.length);
    };

    pullWeighted(unattemptedBySubj);
    // 3. Fill any remaining slots with mastered questions.
    if (selected.length < cap) pullWeighted(masteredBySubj);

    return scopePack(
      root.path.length ? `drill::${nodeKey(root)}::${cap}` : `top1_weakest_${cap}`,
      root.path.length ? `${root.label} drill (${selected.length})` : `Daily practice (${selected.length})`,
      root.path.length ? root.label : "EE 45% · ESAS 30% · Math 25%",
      selected,
      Math.max(15, Math.round(selected.length * 1.8))
    );
  }

  const DAY_MS = 86_400_000;

  function spacedIntervalDays(rec) {
    const wins = Math.max(1, Number(rec?.correct) || 1);
    if (wins >= 4) return 14;
    if (wins === 3) return 7;
    if (wins === 2) return 3;
    return 1;
  }

  function getDueReviewSummary(root, nowMs = Date.now()) {
    const all = root.questions || [];
    const seen = new Set();
    const dueMissed = [];
    const dueMastered = [];
    let nextDueAtMs = Infinity;
    let attemptedCount = 0;

    for (const q of all) {
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) continue;
      attemptedCount++;

      if (rec.lastCorrect === false) {
        const acc = rec.correct / Math.max(1, rec.attempts);
        const lastMs = Date.parse(rec.lastSeen) || 0;
        dueMissed.push({ q, acc, lastMs });
      } else {
        const lastMs = Date.parse(rec.lastSeen) || 0;
        const intervalMs = spacedIntervalDays(rec) * DAY_MS;
        const dueAtMs = lastMs + intervalMs;
        if (nowMs >= dueAtMs) {
          dueMastered.push({ q, overdueMs: nowMs - dueAtMs });
        } else if (dueAtMs < nextDueAtMs) {
          nextDueAtMs = dueAtMs;
        }
      }
    }

    dueMissed.sort((a, b) => (a.acc !== b.acc ? a.acc - b.acc : a.lastMs - b.lastMs));
    dueMastered.sort((a, b) => b.overdueMs - a.overdueMs);

    const ordered = [
      ...dueMissed.map((x) => x.q),
      ...dueMastered.map((x) => x.q)
    ];

    return {
      totalDue: ordered.length,
      missedDueCount: dueMissed.length,
      masteredDueCount: dueMastered.length,
      attemptedCount,
      nextDueAtMs: Number.isFinite(nextDueAtMs) ? nextDueAtMs : null,
      questions: ordered
    };
  }

  function formatUntilDue(nextDueAtMs, nowMs = Date.now()) {
    if (!nextDueAtMs) return "";
    const diffMs = Math.max(60_000, nextDueAtMs - nowMs);
    const hours = Math.round(diffMs / 3_600_000);
    if (hours < 24) return `${Math.max(1, hours)}h`;
    const days = Math.round(diffMs / DAY_MS);
    return `${days}d`;
  }

  function dueReviewPack(root, maxItems = 25) {
    const summary = getDueReviewSummary(root);
    const selected = summary.questions.slice(0, maxItems);
    const note =
      summary.totalDue > selected.length
        ? `Spaced repetition (1d → 3d → 7d → 14d) · ${selected.length} most urgent of ${summary.totalDue} due`
        : "Spaced repetition (1d → 3d → 7d → 14d)";
    return scopePack(
      "spaced_due_review",
      `Due for Review (${selected.length})`,
      note,
      selected,
      Math.max(10, Math.round(selected.length * 1.75))
    );
  }

  const PRC_ANNEX_A_WEIGHTS = {
    "EE Professional Subjects": [
      ["A. Electromagnetism", 10],
      ["B. Electric Circuits 1 (DC & Network Theorems)", 10],
      ["C. Electric Circuits 2 (AC, Transients & Polyphase)", 10],
      ["D. Electronic Communications, Electronics 1 & 2", 5],
      ["E. Electrical Apparatus & Devices, Industrial Electronics", 5],
      ["F. Electrical Machinery 1 (DC Machines & Transformers)", 5],
      ["G. Electrical Machinery 2 (AC Machinery)", 10],
      ["H. Instrumentation & Control, Feedback Control & Research Methods", 10],
      ["I. Electrical Systems & Illumination Engineering Design (incl. PEC)", 10],
      ["J. Power Plant Engineering Design, Distribution & Substation Design", 5],
      ["K. Power System Analysis", 20]
    ],
    "ESAS": [
      ["A. Chemistry (incl. Energy/Batteries/Solar/Renewables)", 5],
      ["B. Physics", 15],
      ["C. Computer Programming, Microprocessor Systems & Logic Circuits", 15],
      ["D. Materials Science & Environmental Science/Engineering", 5],
      ["E. Fluid Mechanics", 5],
      ["F. Mechanics of Deformable Bodies & Engineering Mechanics", 5],
      ["G. Basic Thermodynamics", 5],
      ["H. EE Laws, Codes, Ethics, BOSH & Electrical Standards", 20],
      ["I. Engineering Economics", 15],
      ["J. Technopreneurship 101 & Engineering / Project Management", 10]
    ],
    "Mathematics": [
      ["A. Algebra (College, Linear/Matrices & Discrete)", 5],
      ["B. Trigonometry", 5],
      ["C. Analytic, Plane & Solid Geometry", 5],
      ["D. Probability, Statistics & Advanced Math (Complex/Vector/Series)", 5],
      ["E. Calculus 1 (Differential Calculus)", 15],
      ["F. Calculus 2 (Integral Calculus)", 15],
      ["G. Engineering Data Analysis", 20],
      ["H. Differential Equations", 15],
      ["I. Numerical Methods & Analysis", 15]
    ]
  };

  function normalizeMockPrompt(text) {
    return String(text || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function orderBucketByMastery(items) {
    const unseen = [];
    const missed = [];
    const mastered = [];
    for (const q of items) {
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) {
        unseen.push(q);
      } else if (rec.lastCorrect === false) {
        missed.push(q);
      } else {
        mastered.push({ q, lastMs: Date.parse(rec.lastSeen) || 0, rand: Math.random() });
      }
    }
    mastered.sort((a, b) => (a.lastMs !== b.lastMs ? a.lastMs - b.lastMs : a.rand - b.rand));
    return [...shuffleArray(unseen), ...shuffleArray(missed), ...mastered.map((x) => x.q)];
  }

  function timedMockPack(root, subjectKey, shortLabel, maxItems = 100) {
    const topicMap = window.REE_PRC_TOPIC_MAP || {};
    const subjPools = [];
    const seenPoolIds = new Set();

    // Build subject pool from all packs using primary PRC subject classification (fallback to path[0])
    for (const pack of state.packs) {
      for (const q of pack.questions) {
        if (seenPoolIds.has(q.id)) continue;
        const meta = topicMap[q.id];
        const qSubj = (meta && meta.s) || (q.path && q.path[0]);
        if (qSubj === subjectKey) {
          seenPoolIds.add(q.id);
          subjPools.push(q);
        }
      }
    }
    if (subjPools.length === 0 && root && root.children && root.children.has(subjectKey)) {
      for (const q of root.children.get(subjectKey).questions) {
        if (!seenPoolIds.has(q.id)) {
          seenPoolIds.add(q.id);
          subjPools.push(q);
        }
      }
    }

    const weights = PRC_ANNEX_A_WEIGHTS[subjectKey] || [];
    const count = Math.min(maxItems, subjPools.length);
    const usedIds = new Set();
    const usedPrompts = new Set();
    const usedVariants = new Set();

    const canPick = (q) => {
      if (usedIds.has(q.id)) return false;
      const normP = normalizeMockPrompt(q.prompt);
      if (normP && usedPrompts.has(normP)) return false;
      const meta = topicMap[q.id];
      const vg = (meta && meta.v) || (q.variantGroupId && !String(q.variantGroupId).startsWith("solo-") ? q.variantGroupId : null);
      if (vg && usedVariants.has(vg)) return false;
      return true;
    };

    const markPicked = (q) => {
      usedIds.add(q.id);
      const normP = normalizeMockPrompt(q.prompt);
      if (normP) usedPrompts.add(normP);
      const meta = topicMap[q.id];
      const vg = (meta && meta.v) || (q.variantGroupId && !String(q.variantGroupId).startsWith("solo-") ? q.variantGroupId : null);
      if (vg) usedVariants.add(vg);
    };

    const byTopic = new Map();
    for (const q of subjPools) {
      const meta = topicMap[q.id];
      const t = (meta && meta.t) || q.prcTopic || "Uncategorized";
      if (!byTopic.has(t)) byTopic.set(t, []);
      byTopic.get(t).push(q);
    }

    const picked = [];
    const shortfalls = [];

    if (weights.length > 0 && count > 0) {
      for (const [topicName, rawWeight] of weights) {
        const quota = maxItems === 100 ? rawWeight : Math.round((rawWeight * count) / 100);
        const bucket = orderBucketByMastery(byTopic.get(topicName) || []);
        let taken = 0;
        for (const q of bucket) {
          if (taken >= quota || picked.length >= count) break;
          if (!canPick(q)) continue;
          markPicked(q);
          picked.push(q);
          taken++;
        }
        if (taken < quota) {
          shortfalls.push({ topic: topicName, quota, picked: taken, shortfall: quota - taken });
        }
      }
    }

    // Deterministic backfill if any topic fell short (or if no weights)
    if (picked.length < count) {
      const remaining = orderBucketByMastery(subjPools);
      for (const q of remaining) {
        if (picked.length >= count) break;
        if (!canPick(q)) continue;
        markPicked(q);
        picked.push(q);
      }
    }
    // Last-resort backfill ignoring variant/prompt dedup only if pool itself was constrained
    if (picked.length < count) {
      for (const q of orderBucketByMastery(subjPools)) {
        if (picked.length >= count) break;
        if (usedIds.has(q.id)) continue;
        usedIds.add(q.id);
        picked.push(q);
      }
    }

    let unseenUsed = 0;
    for (const q of picked) {
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) unseenUsed++;
    }

    const sampled = shuffleArray(picked);
    const subjLabel = SUBJECT_FULL[subjectKey] || subjectKey;
    const totalShortfall = shortfalls.reduce((sum, s) => sum + s.shortfall, 0);
    const shortfallNote = totalShortfall === 0 ? "0 shortages" : `${totalShortfall} topic shortage(s)`;
    const subtitle =
      unseenUsed === sampled.length
        ? `${subjLabel} · All ${sampled.length} unseen · PRC Annex A (${shortfallNote})`
        : `${subjLabel} · ${unseenUsed} unseen, ${sampled.length - unseenUsed} review · PRC Annex A (${shortfallNote})`;

    const pack = scopePack(
      `top1_mock_${shortLabel.toLowerCase()}_${sampled.length}`,
      `Mock: ${shortLabel} ${sampled.length} (PRC Timed Board)`,
      subtitle,
      sampled,
      240
    );
    pack.shortfalls = shortfalls;
    return pack;
  }

  const WE6_PACK_IDS = new Set([
    "we6_01_esas04_deformable_bodies",
    "we6_02_esas05_basic_thermo",
    "we6_03_math_eda2_numerical"
  ]);

  function isDeformableBodiesQuestion(q) {
    if (q.packId === "we6_01_esas04_deformable_bodies") return true;
    const text = `${(q.path || []).join(" ")} ${q.subtopic || ""}`;
    return /Strength of Materials|Deformable|Axial|Punching Shear|Single vs\. Double Shear|Hooke|Self-Weight|Composite Axial|Thermal Stress|Poisson|Elastic Constants|Pressure Vessel|Torsion|Helical Spring|Beam Bending|Flexure|Transverse Shear|Shear & Bending Moment|Beam Deflection|Combined Axial|Combined Bending|Combined Loading|Mohr|Euler Column|Buckling|Stress–Strain|Factor of Safety & True Stress/i.test(text);
  }

  function weeklyExam6DrillPack() {
    const items = [];
    const seen = new Set();
    for (const pack of state.packs) {
      if (!WE6_PACK_IDS.has(pack.id)) continue;
      for (const q of pack.questions) {
        if (seen.has(q.id)) continue;
        seen.add(q.id);
        items.push({ ...q, path: questionPath(q, pack), packId: pack.id, packTitle: pack.shortTitle });
      }
    }
    const ordered = orderBucketByMastery(items);
    let unseenCount = 0;
    for (const q of ordered) {
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) unseenCount++;
    }
    return scopePack(
      "we6_new_topics_drill",
      "Weekly Exam 6 — New Topics Drill (Deformable Bodies, Basic Thermo, EDA 2 & Numerical)",
      `${ordered.length} items · ${unseenCount} unseen · ESAS 04, ESAS 05, Math 09/10/12`,
      ordered,
      150
    );
  }

  function weeklyExam6MockPack() {
    const topicMap = window.REE_PRC_TOPIC_MAP || {};
    const mathPool = [];
    const esasPool = [];
    const seenPoolIds = new Set();

    for (const pack of state.packs) {
      for (const q of pack.questions) {
        if (seenPoolIds.has(q.id)) continue;
        const meta = topicMap[q.id];
        const qSubj = (meta && meta.s) || (q.path && q.path[0]);
        if (qSubj === "Mathematics" || qSubj === "ESAS") {
          seenPoolIds.add(q.id);
          const item = { ...q, path: questionPath(q, pack), packId: pack.id, packTitle: pack.shortTitle };
          if (qSubj === "Mathematics") mathPool.push(item);
          else esasPool.push(item);
        }
      }
    }

    const usedIds = new Set();
    const usedPrompts = new Set();
    const usedVariants = new Set();

    const canPick = (q) => {
      if (usedIds.has(q.id)) return false;
      const normP = normalizeMockPrompt(q.prompt);
      if (normP && usedPrompts.has(normP)) return false;
      const meta = topicMap[q.id];
      const vg = (meta && meta.v) || (q.variantGroupId && !String(q.variantGroupId).startsWith("solo-") ? q.variantGroupId : null);
      if (vg && usedVariants.has(vg)) return false;
      return true;
    };

    const markPicked = (q) => {
      usedIds.add(q.id);
      const normP = normalizeMockPrompt(q.prompt);
      if (normP) usedPrompts.add(normP);
      const meta = topicMap[q.id];
      const vg = (meta && meta.v) || (q.variantGroupId && !String(q.variantGroupId).startsWith("solo-") ? q.variantGroupId : null);
      if (vg) usedVariants.add(vg);
    };

    const takeFrom = (candidates, quota, target) => {
      let taken = 0;
      for (const q of orderBucketByMastery(candidates)) {
        if (taken >= quota) break;
        if (!canPick(q)) continue;
        markPicked(q);
        target.push(q);
        taken++;
      }
      return taken;
    };

    const groupByTopic = (pool) => {
      const m = new Map();
      for (const q of pool) {
        const meta = topicMap[q.id];
        const t = (meta && meta.t) || q.prcTopic || "Uncategorized";
        if (!m.has(t)) m.set(t, []);
        m.get(t).push(q);
      }
      return m;
    };

    // 50 Mathematics: 15 EDA 1–2 + 15 Numerical Methods + 20 balanced across all previous Math topics
    const mathByTopic = groupByTopic(mathPool);
    const mathQuotas = [
      ["G. Engineering Data Analysis", 15],
      ["I. Numerical Methods & Analysis", 15],
      ["A. Algebra (College, Linear/Matrices & Discrete)", 3],
      ["B. Trigonometry", 2],
      ["C. Analytic, Plane & Solid Geometry", 2],
      ["D. Probability, Statistics & Advanced Math (Complex/Vector/Series)", 3],
      ["E. Calculus 1 (Differential Calculus)", 3],
      ["F. Calculus 2 (Integral Calculus)", 4],
      ["H. Differential Equations", 3]
    ];
    const mathPicked = [];
    for (const [topicName, quota] of mathQuotas) {
      takeFrom(mathByTopic.get(topicName) || [], quota, mathPicked);
    }
    if (mathPicked.length < 50) {
      takeFrom(mathPool, 50 - mathPicked.length, mathPicked);
    }

    // 50 ESAS: 15 Deformable Bodies + 15 Basic Thermo + 20 balanced across all previous ESAS topics
    const esasByTopic = groupByTopic(esasPool);
    const topicF = esasByTopic.get("F. Mechanics of Deformable Bodies & Engineering Mechanics") || [];
    const deformablePool = topicF.filter(isDeformableBodiesQuestion);
    const mechanicsOtherPool = topicF.filter((q) => !isDeformableBodiesQuestion(q));
    const esasPicked = [];
    const defTaken = takeFrom(deformablePool, 15, esasPicked);
    if (defTaken < 15) takeFrom(topicF, 15 - defTaken, esasPicked);
    takeFrom(esasByTopic.get("G. Basic Thermodynamics") || [], 15, esasPicked);
    const prevEsasQuotas = [
      ["A. Chemistry (incl. Energy/Batteries/Solar/Renewables)", 2],
      ["B. Physics", 3],
      ["C. Computer Programming, Microprocessor Systems & Logic Circuits", 3],
      ["D. Materials Science & Environmental Science/Engineering", 2],
      ["E. Fluid Mechanics", 2],
      ["H. EE Laws, Codes, Ethics, BOSH & Electrical Standards", 3],
      ["I. Engineering Economics", 2],
      ["J. Technopreneurship 101 & Engineering / Project Management", 1]
    ];
    takeFrom(mechanicsOtherPool, 2, esasPicked);
    for (const [topicName, quota] of prevEsasQuotas) {
      takeFrom(esasByTopic.get(topicName) || [], quota, esasPicked);
    }
    if (esasPicked.length < 50) {
      takeFrom(esasPool, 50 - esasPicked.length, esasPicked);
    }

    // Items 1–50: Mathematics (cold-shuffled); Items 51–100: ESAS (cold-shuffled)
    const sampled = [...shuffleArray(mathPicked), ...shuffleArray(esasPicked)];
    let unseenUsed = 0;
    for (const q of sampled) {
      const rec = state.progress.questions[q.id];
      if (!rec || rec.attempts === 0) unseenUsed++;
    }
    const subtitle =
      `${mathPicked.length} Math (EDA 1–2, Numerical + prev) · ${esasPicked.length} ESAS (Deformable, Basic Thermo + prev) · ${unseenUsed} unseen`;

    return scopePack(
      "we6_cebu_mock_100",
      "Weekly Exam 6 — EE Cebu (50 Math & 50 ESAS)",
      subtitle,
      sampled,
      240
    );
  }

  // -------------------- Practice home --------------------
  function homeEl(tag, className, label) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (label != null) el.textContent = label;
    return el;
  }

  function homeIcon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    icon.setAttribute("class", "line-icon");
    icon.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#icon-" + name);
    icon.append(use);
    return icon;
  }

  function homeSection(title, extra) {
    const section = homeEl("section", "home-section");
    const head = homeEl("div", "home-section-head");
    head.append(homeEl("h2", "", title));
    if (extra) head.append(extra);
    section.append(head);
    return section;
  }

  function formatRate(rate) {
    if (rate == null) return "—";
    if (rate > 0 && rate < 1) return "<1%";
    if (rate > 99 && rate < 100) return ">99%";
    return Math.round(rate) + "%";
  }

  // The board schedule follows Philippine midnights, even when studying abroad.
  function boardCountdown(now) {
    const days = Math.ceil((BOARD_START - now) / 86400000);
    if (days > 1) return `${days} days to boards`;
    if (days === 1) return "Boards tomorrow";
    if (now < BOARD_END.getTime() + 86400000) return `Board exam day ${1 - days}`;
    return "";
  }

  function watchHomeDates() {
    const dateKey = now => activity.dayKey(now) + boardCountdown(now);
    let last = dateKey(new Date());
    function checkDate() {
      const next = dateKey(new Date());
      if (last === next) return;
      last = next;
      if (document.querySelector("#view-study.is-active.is-home")) refreshStudy();
    }
    document.addEventListener("visibilitychange", checkDate);
    setInterval(checkDate, 60_000);
  }

  function renderDailyPractice(root, actions) {
    const now = new Date();
    const countdown = boardCountdown(now);
    const date = countdown ? new Intl.DateTimeFormat("en-US", {
      month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila"
    }).formatRange(BOARD_START, BOARD_END).replace(/\s*–\s*/, "–") : new Intl.DateTimeFormat("en-US", {
      weekday: "long", month: "long", day: "numeric"
    }).format(now);
    const eyebrow = document.getElementById("study-eyebrow");
    eyebrow.replaceChildren(homeIcon("calendar"));
    if (countdown) eyebrow.append(homeEl("strong", "", countdown), " · ");
    eyebrow.append(homeEl("span", "", date));
    document.getElementById("study-heading").textContent = "Daily practice";
    const size = Math.min(25, root.questions.length);
    document.getElementById("study-meta").textContent = size
      ? `${plural(size, "question")}  ·  All subjects  ·  Untimed`
      : "Upload a question set in Settings to get started.";
    if (!size) return;

    const start = makeButton("Start drill", "btn btn-primary", () =>
      startSession(weakestDrillPack(root), "tutor", { forceView: "paper" })
    );
    start.append(homeIcon("arrow"));
    const customize = makeButton("Customize", "btn btn-ghost", () => {
      const subject = document.getElementById("drill-subject");
      subject.replaceChildren(new Option("All subjects", ""));
      for (const node of sortedChildren(root)) subject.add(new Option(node.label, node.label));
      document.getElementById("drill-count").value = "25";
      document.getElementById("dialog-drill").showModal();
    });
    customize.title = "Customize practice";
    customize.setAttribute("aria-haspopup", "dialog");
    customize.prepend(homeIcon("adjust"));
    actions.append(start, customize);
  }

  function buildSubjectSection(root, data) {
    const totals = `${root.questions.length.toLocaleString("en-US")} questions · ${plural(state.packs.length, "pack")}`;
    const section = homeSection("Subjects", homeEl("span", "home-note", totals));
    const panel = homeEl("div", "home-panel home-subjects");
    const symbols = { Math: "math", ESAS: "science", EE: "power" };
    for (const node of sortedChildren(root)) {
      const subject = data.subjects.find(s => s.node === node);
      const { mastered, total } = subject || nodeStats(node.questions);
      const symbol = symbols[subject?.short] || "book";
      const link = homeEl("a", "home-subject");
      link.href = hashFor(node.path);
      const icon = homeEl("span", "home-symbol is-" + symbol);
      icon.append(homeIcon(symbol));
      const name = homeEl("span", "home-row-text");
      const title = subject?.short === "EE" ? "Electrical Engineering" :
        subject?.short === "ESAS" ? "Engineering Sciences (ESAS)" : node.label;
      const meta = [plural(node.children.size, "topic")];
      if (subject) meta.push(subject.weightLabel + " of exam");
      name.append(homeEl("strong", "", title), homeEl("span", "home-note", meta.join(" · ")));

      const stats = homeEl("span", "home-subject-progress");
      const progress = homeEl("progress");
      progress.max = total;
      progress.value = mastered;
      progress.setAttribute("aria-label", title + " mastery");
      stats.append(homeEl("span", "", `${mastered.toLocaleString("en-US")} / ${total.toLocaleString("en-US")} mastered`), progress);
      link.append(icon, name, stats, homeIcon("next"));
      panel.append(link);
    }
    section.append(panel);
    return section;
  }

  function masteryGoal() {
    return state.progress.goal?.percent ?? DEFAULT_GOAL;
  }

  function showProgressDetails(data, editGoal = false) {
    const panel = document.getElementById("progress-breakdown");
    panel.replaceChildren();
    for (const s of data.subjects) {
      const row = homeEl("div", "home-breakdown-row");
      row.append(homeEl("strong", "", s.short + " · " + s.weightLabel),
        homeEl("span", "", `${s.mastered.toLocaleString("en-US")} / ${s.total.toLocaleString("en-US")} mastered`),
        homeEl("span", "", s.attempted ? formatRate(s.accPct) + " accuracy" : "Untried"));
      panel.append(row);
    }
    const mastered = data.subjects.reduce((total, s) => total + s.mastered, 0);
    panel.append(homeEl("span", "home-breakdown-total",
      `${mastered.toLocaleString("en-US")} mastered across all three exam subjects`));
    const total = document.getElementById("goal-gap");
    const input = document.getElementById("mastery-goal");
    input.value = masteryGoal();
    input.oninput = () => {
      const gap = input.valueAsNumber - data.weightedMastery;
      total.textContent = `${data.weightedMastery.toFixed(2)}% weighted mastery`;
      if (input.validity.valid) {
        total.textContent += gap > 0 ? ` · ${gap.toFixed(2)} points to goal` : " · Practice goal reached";
      }
    };
    input.oninput();
    document.getElementById("dialog-progress").showModal();
    if (editGoal) {
      input.focus();
      input.select();
    }
  }

  function buildProgressSection(root, data) {
    const info = makeButton("", "home-info", () => showProgressDetails(data));
    info.setAttribute("aria-label", "How progress is calculated");
    info.setAttribute("aria-haspopup", "dialog");
    info.append(homeIcon("info"));
    const section = homeSection("Your progress", info);
    const panel = homeEl("div", "home-panel home-progress");
    const summary = homeEl("div", "home-summary");
    const ring = homeEl("span", "home-ring", formatRate(data.weightedMastery));
    ring.style.setProperty("--mastery", data.weightedMastery + "%");
    const details = homeEl("div", "home-row-text");
    const goal = makeButton(`Goal ${masteryGoal()}%`, "home-goal", () => showProgressDetails(data, true));
    goal.append(homeIcon("edit"));
    goal.setAttribute("aria-haspopup", "dialog");
    goal.setAttribute("aria-label", `Edit mastery goal, currently ${masteryGoal()}%`);
    details.append(homeEl("strong", "", "Weighted mastery"), goal);
    summary.append(ring, details);
    const accuracy = homeEl("div", "home-accuracy");
    const label = data.totalAttempted ? `Accuracy · ${plural(data.totalAttempted, "question")} tried` : "Accuracy";
    accuracy.append(homeEl("span", "", label),
      homeEl("strong", "", data.totalAttempted ? formatRate(data.weightedAccuracy) : "No attempts yet"));
    panel.append(summary, accuracy);

    function reviewButton(icon, label, count, launch) {
      const button = makeButton("", "home-review", launch);
      button.disabled = !count;
      button.append(homeIcon(icon), homeEl("span", "", label), homeEl("strong", "", count), homeIcon("next"));
      panel.append(button);
      return button;
    }
    const due = getDueReviewSummary(root);
    const review = reviewButton("replay", "Due for review", due.totalDue, () =>
      startSession(dueReviewPack(root), "tutor", { forceView: "paper" })
    );
    if (!due.totalDue && due.nextDueAtMs) {
      review.querySelector("span").textContent = "Next review in " + formatUntilDue(due.nextDueAtMs);
    }
    const missed = getMissedQuestions();
    reviewButton("missed", "Missed questions", missed.length, () =>
      startSession(missedPack(), "tutor", { forceView: "paper" })
    );
    if (missed.length) {
      const focus = homeEl("div", "home-focus");
      const topic = data.weakestTopic;
      if (topic) {
        const link = homeEl("a", "", `Review ${topic.subjectShort} · ${topic.node.label}`);
        link.href = hashFor(topic.node.path);
        link.title = `${formatRate(topic.accPct)} accuracy · ${topic.missed} missed`;
        focus.append(link);
      }
      focus.append(makeButton("Copy report", "btn btn-ghost btn-sm", () => copyWeakSpotReport()));
      panel.append(focus);
    }
    section.append(panel);
    return section;
  }

  function formatSessionDate(isoStr) {
    try {
      const dt = new Date(isoStr);
      if (Number.isNaN(dt.getTime())) return "";
      return new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(dt);
    } catch (_) {
      return String(isoStr || "").slice(0, 10);
    }
  }

  function buildRecentResults() {
    const sessions = Array.isArray(state.progress.sessions) ? state.progress.sessions : [];
    const toggle = sessions.length > 5 ? makeButton(
      state.showAllHistory ? "Show latest 5" : `Show all (${sessions.length})`,
      "btn btn-ghost btn-sm",
      () => {
        state.showAllHistory = !state.showAllHistory;
        refreshStudy();
      }
    ) : null;
    const section = homeSection("Recent results", toggle);
    const panel = homeEl("div", "home-panel home-results");
    section.append(panel);
    if (!sessions.length) {
      const empty = homeEl("div", "home-empty");
      empty.append(homeIcon("report"), homeEl("span", "", "Finish a drill or exam to see your results here."));
      panel.append(empty);
      return section;
    }

    for (const sess of state.showAllHistory ? sessions : sessions.slice(0, 5)) {
      const total = Math.max(1, Number(sess.total) || 1);
      const score = Math.max(0, Math.min(total, Number(sess.score) || 0));
      const canReview = Array.isArray(sess.items) && sess.items.length > 0;
      const btn = makeButton("", "home-result", () => openSavedSessionResult(sess));
      const name = homeEl("span", "home-row-text");
      const meta = [formatSessionDate(sess.date), formatTime(Number(sess.durationSec) || 0)];
      if (!canReview) meta.push("Summary only");
      name.append(homeEl("strong", "", sess.packTitle || "Practice"),
        homeEl("span", "home-note", meta.filter(Boolean).join(" · ")));
      const stat = homeEl("span", "home-result-score");
      stat.append(homeEl("strong", "", Math.round(score / total * 100) + "%"),
        homeEl("span", "home-note", `${score}/${total}`));
      btn.append(name, stat, homeIcon("next"));
      panel.append(btn);
    }
    return section;
  }

  function openSavedSessionResult(sess) {
    if (migrateSessionChoiceRemaps(sess)) {
      safeSet(STORAGE_PROGRESS, state.progress);
    }
    const qById = new Map();
    for (const pack of state.packs) {
      for (const q of pack.questions) {
        if (!qById.has(q.id)) {
          qById.set(q.id, { ...q, packId: pack.id, packTitle: pack.shortTitle });
        }
      }
    }

    if (Array.isArray(sess.items) && sess.items.length > 0) {
      const questions = [];
      const answers = [];
      for (const item of sess.items) {
        const q = qById.get(item.id);
        if (!q) continue;
        questions.push(q);
        answers.push(item.choice === null || item.choice === undefined ? null : Number(item.choice));
      }

      if (questions.length > 0) {
        stopTimer();
        const packObj = {
          id: sess.packId || "saved_session",
          title: sess.packTitle || "Saved Exam Result",
          shortTitle: sess.packTitle || "Saved Exam",
          subject: questions[0].path?.[0] || "Review",
          recommendedMinutes: Math.max(10, Math.round(questions.length * 1.75)),
          questions
        };

        state.session = {
          pack: packObj,
          mode: sess.mode === "exam" ? "exam" : "tutor",
          view: "paper",
          questions,
          index: 0,
          answers,
          checked: new Array(questions.length).fill(true),
          flagged: new Array(questions.length).fill(false),
          struck: questions.map((q) => q.choices.map(() => false)),
          startedAt: Date.parse(sess.date) || Date.now(),
          elapsedSec: Number(sess.durationSec) || 0,
          timerId: null,
          paused: true,
          autoPaused: false,
          submitted: true,
          paperBuilt: false,
          paperPage: 0,
          paperEls: null,
          sheetEls: null
        };

        document.getElementById("arena-mode-badge").textContent =
          state.session.mode === "exam" ? "Timed exam" : "Tutor";
        document.getElementById("arena-pack-title").textContent = packObj.title;
        document.getElementById("btn-submit-exam").hidden = true;
        document.getElementById("btn-view-results").hidden = false;
        document.getElementById("arena-timer").hidden = state.session.mode !== "exam";
        document.getElementById("btn-toggle-timer").hidden = true;
        document.getElementById("btn-reset-timer").hidden = true;
        updateTimerDisplay();

        resetPaper();
        const correctCount = questions.filter((q, i) => answers[i] === q.answerIndex).length;
        const pct = Math.round((correctCount / questions.length) * 100);
        populateSummaryScreen(state.session, correctCount, questions.length, pct, sess.date);

        if (location.hash !== "#/practice") {
          state.returnHash = location.hash || "#/";
          state.pushedPractice = true;
          location.hash = "#/practice";
        }
        showView("practice");
        showResultsSummary();
        return;
      }
    }

    // Fallback for older sessions saved before per-question snapshots existed
    const matchPack = state.packs.find((p) => p.id === sess.packId);
    if (matchPack) {
      showToast("Earlier session only saved the score — opening pack to retake.");
      startSession(matchPack, sess.mode === "exam" ? "exam" : "tutor");
    } else {
      showToast(`${sess.packTitle}: ${sess.score}/${sess.total} (${Math.round((sess.score / Math.max(1, sess.total)) * 100)}%)`);
    }
  }

  function renderHome(body, root, actions, selectedDay) {
    renderDailyPractice(root, actions);
    if (!root.questions.length) return;
    const data = computeBoardReadiness(root);
    body.append(buildSubjectSection(root, data), buildProgressSection(root, data),
      buildExamSection(data, root), buildRecentResults(), activity.build(state.progress.activity, selectedDay));

    if (state.guides.length) {
      const guides = homeEl("a", "home-guide-link", `Explore ${state.guides.length} study guides`);
      guides.href = "#/guides";
      guides.prepend(homeIcon("book"));
      guides.append(homeIcon("arrow"));
      body.append(guides);
    }
  }

  function examRow(icon, title, meta) {
    const row = homeEl("div", "home-exam");
    const label = homeEl("div", "home-row-text");
    label.append(homeEl("strong", "", title), homeEl("span", "home-note", meta));
    row.append(homeIcon(icon), label);
    return row;
  }

  function buildExamSection(data, root) {
    const section = homeSection("Timed exams");
    const panel = homeEl("div", "home-panel home-exams");
    const mock = examRow("clock", "Board mock", "100 questions · 240 min · Unseen first");
    const buttons = homeEl("div", "home-exam-actions");
    for (const s of data.subjects) {
      const btn = makeButton(s.short, "btn btn-secondary btn-sm", () =>
        startSession(timedMockPack(root, s.key, s.short), "exam", { forceView: "paper" })
      );
      btn.disabled = !s.total;
      btn.setAttribute("aria-label", `Start ${s.short} mock exam, ${Math.min(s.total, 100)} questions`);
      btn.title = `${s.total - s.attempted} unseen ${s.short} questions remaining`;
      buttons.append(btn);
    }
    mock.append(buttons);
    panel.append(mock);

    const we6Row = examRow(
      "calendar",
      "Weekly Exam 6 — EE Cebu",
      "100 questions (50 Math · 50 ESAS) · 240 min · Unseen first"
    );
    const we6Cov = homeEl("details", "home-coverage");
    we6Cov.append(
      homeEl("summary", "", "Coverage"),
      "Math 09 EDA 1 · Math 10 EDA 2 · Math 12 Numerical Methods (+ previous Math) · ESAS 04 Deformable Bodies · ESAS 05 Basic Thermo (+ previous ESAS)"
    );
    we6Row.querySelector(".home-row-text").append(we6Cov);
    const we6Controls = homeEl("div", "home-exam-actions");
    const we6Print = makeButton("", "btn btn-ghost btn-sm", () => openPdfModal("mock::we6_cebu_100"));
    we6Print.setAttribute("aria-label", "Print Weekly Exam 6 — EE Cebu");
    we6Print.title = "Print Weekly Exam 6 (50 Math & 50 ESAS)";
    we6Print.append(homeIcon("print"));
    const we6DrillBtn = makeButton("Drill 90", "btn btn-ghost btn-sm", () =>
      startSession(weeklyExam6DrillPack(), "tutor", { forceView: "paper" })
    );
    we6DrillBtn.title = "Practice the 90 new Weekly Exam 6 items (Deformable Bodies, Basic Thermo, EDA 2 & Numerical)";
    const we6StartBtn = makeButton("Start exam", "btn btn-secondary btn-sm", () =>
      startSession(weeklyExam6MockPack(), "exam", { forceView: "paper" })
    );
    we6StartBtn.setAttribute("aria-label", "Start Weekly Exam 6 mock exam, 50 Math and 50 ESAS");
    we6Controls.append(we6Print, we6DrillBtn, we6StartBtn);
    we6Row.append(we6Controls);
    panel.append(we6Row);

    for (const exam of getMockExams()) {
      const meta = [exam.date, plural(exam.questions.length, "question"), `${exam.minutes} min`];
      const row = examRow("calendar", exam.title, meta.filter(Boolean).join(" · "));
      if (exam.codes.length) {
        const coverage = homeEl("details", "home-coverage");
        coverage.append(homeEl("summary", "", "Coverage"), exam.codes.join(" · "));
        row.querySelector(".home-row-text").append(coverage);
      }
      const controls = homeEl("div", "home-exam-actions");
      const print = makeButton("", "btn btn-ghost btn-sm", () => openPdfModal("mock::" + exam.name));
      print.setAttribute("aria-label", "Print " + exam.title);
      print.title = "Print " + exam.title;
      print.append(homeIcon("print"));
      controls.append(print, makeButton("Start exam", "btn btn-secondary btn-sm", () =>
        startSession(mockPack(exam), "exam")));
      row.append(controls);
      panel.append(row);
    }
    section.append(panel);
    return section;
  }

  function renderNodeChildren(body, node) {
    const kids = sortedChildren(node);
    const inlineSections = node.path.length >= 2 && kids.length > 0 &&
      kids.every((k) => !isLeaf(k) && Array.from(k.children.values()).every(isLeaf));

    if (inlineSections) {
      for (const section of kids) {
        const st = nodeStats(section.questions);
        const secUnseen = getUnseenQuestions(section.questions);
        const practiceBtn =
          secUnseen.length > 0 && secUnseen.length < st.total
            ? makeButton(`Practice unseen (${secUnseen.length})`, "btn btn-ghost btn-sm", () =>
                startSession(unseenNodePack(section, secUnseen), "tutor")
              )
            : makeButton("Practice section", "btn btn-ghost btn-sm", () =>
                startSession(nodePack(section), "tutor")
              );
        body.appendChild(listLabel(section.label, `${plural(st.total, "question")} · ${st.mastered}/${st.total}`, practiceBtn));
        const list = rowList();
        for (const leaf of sortedChildren(section)) list.appendChild(buildLeafRow(leaf));
        body.appendChild(list);
      }
      return;
    }

    const allLeaves = kids.every(isLeaf);
    const sectionLabel = node.path.length === 1 ? "Topics" : allLeaves ? "Subtopics" : "Sections";
    const countWord = node.path.length === 1 ? "topic" : allLeaves ? "subtopic" : "section";
    body.appendChild(listLabel(sectionLabel, plural(kids.length, countWord)));
    const list = rowList();
    for (const kid of kids) list.appendChild(isLeaf(kid) ? buildLeafRow(kid) : buildNavRow(kid));
    body.appendChild(list);
  }

  // -------------------- Study Guides (Rendered Paper) --------------------
  function disconnectGuideReader() {
    window.REEGuideTTS?.stop?.();
    state.notebook?.destroy();
    state.notebook = null;
    if (state.guideObserver) {
      state.guideObserver.disconnect();
      state.guideObserver = null;
    }
  }

  function applyGuideSize(size) {
    state.guideSize = size === "large" ? "large" : "normal";
    try { localStorage.setItem("ree_guide_size", state.guideSize); } catch (_) {}
    const paper = document.getElementById("guide-paper");
    if (paper) paper.classList.toggle("is-large", state.guideSize === "large");
    document.querySelectorAll("[data-guide-size]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.guideSize === state.guideSize));
    });
  }

  function syncGuideModeToolbar(guide) {
    const modeSwitch = document.getElementById("guide-mode-switch");
    const hideBtn = document.getElementById("btn-guide-hide-solutions");
    const supportsProblem = Boolean(guide && guide.problemFirst);

    if (modeSwitch) {
      modeSwitch.hidden = !supportsProblem;
      modeSwitch.querySelectorAll("[data-guide-mode]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.guideMode === state.guideMode));
      });
    }
    if (hideBtn) {
      const problems = supportsProblem && state.guideMode === "problem";
      const showHide = problems || guide.sections.some(section =>
        section.blocks.some(block => block.example || block.formulas?.some(f => f.example))
      );
      hideBtn.hidden = !showHide;
      hideBtn.setAttribute("aria-pressed", String(state.guideHideSolutions));
      hideBtn.textContent = `${state.guideHideSolutions ? "Show" : "Hide"} ${problems ? "solutions" : "examples"}`;
    }
  }

  function applyGuideMode(mode) {
    if (mode === state.guideMode) return;
    state.guideMode = mode === "reference" ? "reference" : "problem";
    try { localStorage.setItem("ree_guide_mode", state.guideMode); } catch (_) {}
    if (state.currentGuide) {
      renderGuidePaper(state.currentGuide.id);
    }
  }

  function toggleGuideSolutions() {
    state.guideHideSolutions = !state.guideHideSolutions;
    if (state.currentGuide) {
      renderGuidePaper(state.currentGuide.id);
    }
  }

  function renderGuidesIndex() {
    disconnectGuideReader();
    state.currentGuide = null;
    document.getElementById("guides-index").hidden = false;
    document.getElementById("guides-reader").hidden = true;

    const filters = document.getElementById("guide-filters");
    const query = document.getElementById("guide-query");
    const body = document.getElementById("guides-list-body");
    const subjects = [...new Set(state.guides.map(g => g.subject))].sort(
      (a, b) => GUIDE_SUBJECT_ORDER.indexOf(a) - GUIDE_SUBJECT_ORDER.indexOf(b)
    );
    const entries = state.guides.map(g => ({
      guide: g,
      keywords: [g.title, g.subject, g.code, g.subtitle, ...g.sections.flatMap(section => [
        section.heading, ...section.blocks.flatMap(block => [
          block.title, block.caption, ...(block.formulas || []).map(f => f.label),
          ...(block.items || []).map(item => item.term)
        ])
      ])].join(" ").toLowerCase()
    }));

    function updateLibrary() {
      const subject = filters.querySelector('[aria-pressed="true"]').value;
      const terms = query.value.trim().toLowerCase().split(/\s+/);
      const matches = entries.filter(({ guide, keywords }) =>
        (!subject || guide.subject === subject) && terms.every(term => keywords.includes(term))
      );
      document.getElementById("guides-meta").textContent = matches.length === entries.length
        ? `${plural(entries.length, "guide")} across ${plural(subjects.length, "subject")}`
        : `${matches.length} of ${entries.length} guides`;
      body.replaceChildren();
      if (!matches.length) {
        body.textContent = "No guides found. Try another topic or choose All subjects.";
        return;
      }
      for (const name of subjects) {
        const group = matches.filter(entry => entry.guide.subject === name);
        if (!group.length) continue;
        const section = document.createElement("section");
        section.dataset.subject = name;
        const heading = document.createElement("h2");
        heading.textContent = name;
        const grid = document.createElement("div");
        grid.className = "guide-grid";
        for (const { guide } of group) grid.append(buildGuideTile(guide));
        section.append(heading, grid);
        body.append(section);
      }
    }

    if (!filters.childElementCount) {
      for (const subject of ["", ...subjects]) {
        const button = document.createElement("button");
        button.type = "button";
        button.value = subject;
        button.textContent = subject || "All subjects";
        button.setAttribute("aria-pressed", String(!subject));
        button.onclick = () => {
          for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
          updateLibrary();
        };
        filters.append(button);
      }
      query.oninput = updateLibrary;
    }
    updateLibrary();
  }

  // Remember the last notebook page per guide (and per layout mode) on this device.
  const GUIDE_POS_KEY = "ree_guide_position_v1";
  function guidePosKey(guide) {
    return `${guide.id}:${guide.problemFirst && state.guideMode === "problem" ? "problem" : "reference"}`;
  }
  function readGuidePos(guide) {
    const all = safeGet(GUIDE_POS_KEY, {});
    const rec = all && all[guidePosKey(guide)];
    return rec && Number.isInteger(rec.page) && rec.page > 0 ? rec : null;
  }
  function saveGuidePos(guide, page, total) {
    const all = safeGet(GUIDE_POS_KEY, {}) || {};
    all[guidePosKey(guide)] = { page, total, at: Date.now() };
    try { localStorage.setItem(GUIDE_POS_KEY, JSON.stringify(all)); } catch (_) {}
  }

  function buildGuideTile(guide) {
    const tile = document.getElementById("guide-tile").content.firstElementChild.cloneNode(true);
    tile.href = `#/guides/${encodeURIComponent(guide.id)}`;
    tile.querySelector(".tile-code").textContent = guide.code || guide.subject;
    tile.querySelector("h3").textContent = guide.title;
    tile.querySelector(".tile-description").textContent = guide.subtitle;
    const pos = readGuidePos(guide);
    tile.querySelector(".tile-info").textContent = guideStats(guide) +
      (pos ? ` · Resume page ${pos.page + 1}${pos.total ? ` of ${pos.total}` : ""}` : "");
    return tile;
  }

  function guideStats(guide) {
    return [plural(guide.sections.length, "section"), guide.readMinutes && `${guide.readMinutes} min read`]
      .filter(Boolean).join(" · ");
  }

  function renderGuidePaper(guideId) {
    disconnectGuideReader();
    const guide = state.guides.find((g) => g.id === guideId);
    if (!guide) {
      location.replace("#/guides");
      return;
    }
    if (guide !== state.currentGuide) {
      const saved = readGuidePos(guide);
      state.guidePage = saved ? saved.page : 0;
      document.getElementById("btn-guide-options").setAttribute("aria-expanded", "false");
    }
    state.currentGuide = guide;

    document.getElementById("guides-index").hidden = true;
    document.getElementById("guides-reader").hidden = false;

    // Practice cross-link
    const pracBtn = document.getElementById("btn-guide-practice");
    if (guide.practiceHash) {
      pracBtn.href = guide.practiceHash;
      pracBtn.hidden = false;
    } else {
      pracBtn.hidden = true;
    }

    // Build rendered paper content
    const paper = document.getElementById("guide-paper");
    document.getElementById("guide-layout").value = state.guideLayout;
    paper.replaceChildren();
    syncGuideModeToolbar(guide);
    buildGuidePaperContent(paper, guide, { forPrint: false });
    const notes = Array.from(paper.querySelectorAll(".gp-notes"));
    const notesBtn = document.getElementById("btn-guide-notes");
    notesBtn.hidden = !notes.length;
    const syncNotesButton = () => {
      const label = notes.every(note => note.open) ? "Collapse all notes" : "Expand all notes";
      if (notesBtn.textContent !== label) notesBtn.textContent = label;
    };
    notesBtn.onclick = () => {
      const expand = notes.some(note => !note.open);
      for (const note of notes) note.open = expand;
      syncNotesButton();
    };
    for (const note of notes) {
      note.addEventListener("toggle", () => {
        if (note.isConnected) syncNotesButton();
      });
    }
    syncNotesButton();
    applyGuideSize(state.guideSize);

    // Build desktop sticky TOC + narrow-screen collapsible TOC
    const tocList = document.getElementById("guide-toc-list");
    const mobList = document.getElementById("guide-toc-mobile-list");
    const mobDetails = document.getElementById("guide-toc-mobile");
    tocList.replaceChildren();
    mobList.replaceChildren();
    mobDetails.open = false;

    const tocButtons = [];
    const secEls = [];

    for (const sec of guide.sections) {
      const targetId = `gsec-${sec.id}`;
      const secEl = document.getElementById(targetId);
      if (secEl) secEls.push({ id: targetId, el: secEl });

      const jumpTo = () => {
        const el = document.getElementById(targetId);
        if (!el) return;
        mobDetails.open = false;
        if (state.notebook) {
          state.notebook.goToSection(el);
          el.focus({ preventScroll: true });
          return;
        }
        el.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
        el.focus({ preventScroll: true });
        window.REEGuideTTS?.onManualPageChange?.(el);
      };

      for (const list of [tocList, mobList]) {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "guide-toc-btn";
        button.dataset.target = targetId;
        const label = document.createElement("span");
        renderInline(label, sec.heading);
        button.append(label);
        button.addEventListener("click", jumpTo);
        li.append(button);
        list.append(li);
        tocButtons.push(button);
      }
    }

    const setActiveToc = (targetId) => {
      for (const b of tocButtons) {
        const active = b.dataset.target === targetId;
        b.classList.toggle("is-active", active);
        if (active) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      }
    };
    if (secEls.length > 0) setActiveToc(secEls[0].id);

    if (state.guideLayout !== "continuous") {
      state.notebook = window.createGuideNotebook(paper, {
        start: state.guidePage,
        allowSpread: state.guideLayout === "notebook",
        code: guide.code || guide.subject,
        reducedMotion,
        onChange(index, section, refresh) {
          state.guidePage = index;
          saveGuidePos(guide, index, document.getElementById("guide-page-select").options.length);
          setActiveToc(section.id);
          if (!refresh) window.REEGuideTTS?.onManualPageChange?.();
        }
      });
    } else if ("IntersectionObserver" in window && secEls.length > 0) {
      state.guideObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          if (visible.length > 0) {
            visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            setActiveToc(visible[0].target.id);
          }
        },
        { rootMargin: "-12% 0px -68% 0px", threshold: 0 }
      );
      secEls.forEach(({ el }) => state.guideObserver.observe(el));
    }

    window.REEGuideTTS?.onGuideRendered?.(guide, paper, {
      notebook: state.notebook,
      hideSolutions: state.guideHideSolutions,
      mode: state.guideMode,
    });
  }

  function buildGuidePaperContent(container, guide, { forPrint }) {
    const useProblemFirst = Boolean(guide.problemFirst) && state.guideMode === "problem";
    const blockCtx = {
      forPrint,
      problemFirst: useProblemFirst,
      hideSolutions: !forPrint && state.guideHideSolutions,
      counter: { n: 0 }
    };

    const buildGuideBlock = createGuideBlocks(blockCtx);

    // Masthead
    const head = document.createElement("header");
    head.className = "gp-head";

    const kicker = document.createElement("div");
    kicker.className = "gp-kicker";
    const leftK = document.createElement("span");
    leftK.textContent = guide.code?.startsWith(guide.subject + " ")
      ? guide.code
      : [guide.subject, guide.code].filter(Boolean).join(" · ");
    const rightK = document.createElement("span");
    rightK.textContent = !forPrint ? guideStats(guide) : useProblemFirst
      ? "Problem-First Study Guide · Solved Examples + Formulas"
      : (guide.examTag || "REE Board Exam Study Guide");
    kicker.append(leftK, rightK);

    const h1 = document.createElement("h1");
    h1.className = "gp-title";
    h1.textContent = guide.title;

    const intro = document.createElement("p");
    intro.className = "gp-intro";
    renderInline(
      intro,
      !forPrint ? (guide.subtitle || guide.intro || "") : useProblemFirst
        ? "Every topic starts with a **real board-style Sample Problem** first—followed immediately by its **Answer, Step-by-Step Solution, Formula, Concept Explanation, and Exam Trap**. Switch to **Formula Sheet** anytime in the toolbar for a compact reference view."
        : (guide.intro || guide.subtitle || "")
    );

    head.append(kicker, h1, intro);
    if (!forPrint && guide.intro && guide.subtitle && guide.intro !== guide.subtitle) {
      const overview = document.createElement("details");
      overview.className = "gp-overview";
      const summary = document.createElement("summary");
      summary.textContent = "About this guide";
      const description = document.createElement("p");
      renderInline(description, guide.intro);
      overview.append(summary, description);
      head.append(overview);
    }
    container.appendChild(head);

    // Sections
    for (const sec of guide.sections) {
      const secEl = document.createElement("section");
      secEl.className = "gp-sec";
      if (!forPrint) {
        secEl.id = `gsec-${sec.id}`;
        secEl.tabIndex = -1;
      }

      const secHead = document.createElement("header");
      secHead.className = "gp-sec-head";

      const h2 = document.createElement("h2");
      h2.className = "gp-h2";
      renderInline(h2, sec.heading);
      if (!forPrint && sec.heading) {
        h2.dataset.ttsRaw = String(sec.heading).trim();
        h2.dataset.ttsKind = "heading";
        h2.dataset.ttsLabel = String(sec.heading).trim();
      }
      secHead.appendChild(h2);

      if (sec.lead) {
        const lead = document.createElement("p");
        lead.className = "gp-lead";
        renderInline(lead, sec.lead);
        if (!forPrint) {
          lead.dataset.ttsRaw = String(sec.lead).trim();
          lead.dataset.ttsKind = "prose";
          lead.dataset.ttsLabel = String(sec.heading || "Introduction").trim();
        }
        secHead.appendChild(lead);
      }

      secEl.appendChild(secHead);

      const blocks = sec.blocks || [];
      if (blocks.length) {
        const blocksWrap = document.createElement("div");
        blocksWrap.className = "gp-sec-blocks";
        for (const blk of blocks) {
          const built = buildGuideBlock(blk);
          if (built) blocksWrap.appendChild(built);
        }
        secEl.appendChild(blocksWrap);
      }

      container.appendChild(secEl);
    }

    // Footer
    const foot = document.createElement("footer");
    foot.className = "gp-foot";
    const endText = document.createElement("p");
    endText.className = "gp-foot-note";
    endText.textContent = `End of study guide — ${guide.code ? guide.code + ": " : ""}${guide.title}`;
    foot.appendChild(endText);

    if (!forPrint) {
      const footActions = document.createElement("div");
      footActions.className = "gp-foot-actions";
      if (guide.practiceHash) {
        const pLink = document.createElement("a");
        pLink.className = "btn btn-primary btn-sm";
        pLink.href = guide.practiceHash;
        pLink.textContent = "Practice these questions →";
        footActions.appendChild(pLink);
      }
      const idx = state.guides.findIndex((g) => g.id === guide.id);
      if (idx >= 0 && idx < state.guides.length - 1) {
        const nextG = state.guides[idx + 1];
        const nLink = document.createElement("a");
        nLink.className = "btn btn-secondary btn-sm";
        nLink.href = `#/guides/${encodeURIComponent(nextG.id)}`;
        nLink.textContent = `Next: ${nextG.code || nextG.title} →`;
        footActions.appendChild(nLink);
      }
      if (footActions.childElementCount > 0) foot.appendChild(footActions);

      if (isResourcesLibraryAvailable() && window.REEResourceLibrary && typeof window.REEResourceLibrary.getResourcesForGuide === "function") {
        const sourcesDetails = document.createElement("details");
        sourcesDetails.className = "guide-sources";
        sourcesDetails.hidden = true;
        const srcSummary = document.createElement("summary");
        srcSummary.textContent = "Original Sources & Videos";
        const srcList = document.createElement("div");
        srcList.className = "guide-sources-list";
        sourcesDetails.append(srcSummary, srcList);
        foot.appendChild(sourcesDetails);

        window.REEResourceLibrary.getResourcesForGuide(guide.id).then((items) => {
          if (!Array.isArray(items) || items.length === 0) return;
          srcList.replaceChildren();
          for (const it of items.slice(0, 12)) {
            const a = document.createElement("a");
            a.className = "guide-source-chip";
            a.href = `#/resources/${encodeURIComponent(it.id)}`;
            a.textContent = it.title || it.id;
            srcList.appendChild(a);
          }
          sourcesDetails.hidden = false;
        }).catch(() => {});
      }
    }

    container.appendChild(foot);
  }

  function createGuideBlocks(ctx) {
    const pf = Boolean(ctx && ctx.problemFirst);
    const hideSol = Boolean(ctx && ctx.hideSolutions);

    const tagTts = (el, raw, kind = "prose", label = "") => {
      if (ctx.forPrint || !el || !raw) return el;
      const t = String(raw).trim();
      if (!t) return el;
      el.dataset.ttsRaw = t;
      el.dataset.ttsKind = kind;
      if (label) el.dataset.ttsLabel = label;
      return el;
    };

    const renderDiagram = (spec, extraOpts = {}) => {
      if (!spec || !window.REEGuideDiagrams || typeof window.REEGuideDiagrams.render !== "function") {
        return null;
      }
      return window.REEGuideDiagrams.render(spec, {
        forPrint: Boolean(ctx.forPrint),
        renderInline,
        ...extraOpts,
      });
    };

    const appendDiagrams = (parent, spec, extraOpts = {}) => {
      if (!parent || !spec) return;
      const list = Array.isArray(spec) ? spec : [spec];
      for (const item of list) {
        const fig = renderDiagram(item, extraOpts);
        if (fig) parent.appendChild(fig);
      }
    };

    const buildSubList = (headingText, items, ordered) => {
      const part = document.createElement("div");
      part.className = "gp-fcard-part";
      const sub = document.createElement("div");
      sub.className = "gp-subhead";
      sub.textContent = headingText;
      const list = document.createElement(ordered ? "ol" : "ul");
      list.className = ordered ? "gp-steps" : "gp-list";
      for (const item of items) {
        const li = document.createElement("li");
        renderInline(li, item);
        list.appendChild(li);
      }
      part.append(sub, list);
      tagTts(part, `${headingText}. ${items.join(" ")}`, "prose", headingText);
      return part;
    };

    const buildNoteBox = (kindClass, prefix, text) => {
      const note = document.createElement("div");
      note.className = `gp-note ${kindClass}`;
      if (prefix) {
        const lbl = document.createElement("strong");
        lbl.textContent = prefix;
        note.appendChild(lbl);
      }
      renderInline(note, text);
      return note;
    };

    const buildCodePre = (codeText) => {
      const pre = document.createElement("pre");
      pre.className = "gp-code";
      const code = document.createElement("code");
      code.textContent = codeText;
      pre.appendChild(code);
      return pre;
    };

    function disclosure(className, label, ...content) {
      const details = document.createElement("details");
      details.className = className;
      const summary = document.createElement("summary");
      summary.textContent = label;
      details.append(summary, ...content);
      return details;
    }

    const wrapProblemCard = ({ topic, problem, problemCode, answer, walkthrough, explainLabel, explainNodes }) => {
      ctx.counter.n += 1;
      const numStr = String(ctx.counter.n).padStart(2, "0");

      const card = document.createElement("article");
      card.className = "gp-prob-card";

      const pBox = document.createElement("div");
      pBox.className = "gp-prob-box";

      const meta = document.createElement("h3");
      meta.className = "gp-prob-meta";
      const number = document.createElement("span");
      number.className = "gp-prob-num";
      number.textContent = `Problem ${numStr}`;
      meta.appendChild(number);

      if (topic) {
        const tSpan = document.createElement("span");
        tSpan.className = "gp-prob-topic";
        renderInline(tSpan, topic);
        meta.appendChild(tSpan);
      }
      pBox.appendChild(meta);

      const promptP = document.createElement("p");
      promptP.className = "gp-prob-prompt";
      renderInline(promptP, problem);
      pBox.appendChild(promptP);
      const probTitle = topic ? `Problem ${numStr} · ${topic}` : `Problem ${numStr}`;
      tagTts(pBox, `${topic ? topic + ". " : ""}Sample problem. ${problem}`, "prose", probTitle);

      if (problemCode) {
        const codePre = buildCodePre(problemCode);
        tagTts(codePre, "See the code example on screen.", "code", topic || "Code");
        pBox.appendChild(codePre);
      }
      card.appendChild(pBox);

      const solution = document.createElement("div");
      solution.className = "gp-prob-explain";
      const answerBlock = document.createElement("div");
      answerBlock.className = "gp-sol-band";
      if (answer) {
        const line = document.createElement("p");
        line.className = "gp-sol-answer";
        const label = document.createElement("strong");
        label.textContent = "Answer: ";
        line.append(label);
        renderInline(line, answer);
        tagTts(line, `Answer. ${answer}`, "prose", `Answer · ${probTitle}`);
        answerBlock.append(line);
      }

      const notes = document.createElement("div");
      notes.className = "gp-explain-body";
      if (walkthrough) {
        const walk = document.createElement("div");
        walk.className = "gp-sol-walk";
        for (const line of String(walkthrough).split(/\n+/)) {
          if (line.trim()) walk.append(inline("p", "", line.trim()));
        }
        tagTts(walk, `Walkthrough. ${walkthrough}`, "prose", `Walkthrough · ${probTitle}`);
        // Keep the walkthrough beside the answer on printed pages.
        (ctx.forPrint ? answerBlock : notes).append(walk);
      }
      if (answerBlock.childElementCount) solution.append(answerBlock);
      if (explainNodes?.length) {
        if (ctx.forPrint) notes.append(inline("div", "gp-explain-head", explainLabel));
        notes.append(...explainNodes);
      }
      if (notes.childElementCount) {
        solution.append(ctx.forPrint || hideSol ? notes : disclosure("gp-notes", explainLabel, notes));
      }
      card.append(hideSol ? disclosure("gp-sol-details", "Answer and explanation", solution) : solution);
      return card;
    };

    const protectTinyUnits = (text) => {
      if (typeof text !== "string" || !text.includes("-")) return text;
      return text.replace(
        /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|`[^`]+`)|(^|[\s(/])([A-Za-z]{1,2})-([A-Za-z]{1,2})(?=$|[\s)/.,;:])/g,
        (m, protectedTok, lead, a, b) => (protectedTok ? protectedTok : `${lead}${a}\u2011${b}`)
      );
    };

    function alertBlock(blk) {
      const box = document.createElement("aside");
      box.className = "gp-alert";
      if (blk.title) {
        const st = document.createElement("strong");
        st.className = "gp-alert-title";
        st.textContent = blk.title;
        box.appendChild(st);
      }
      if (blk.body) {
        const p = document.createElement("p");
        renderInline(p, blk.body);
        box.appendChild(p);
      }
      if (Array.isArray(blk.bullets) && blk.bullets.length) {
        const ul = document.createElement("ul");
        ul.className = "gp-list";
        for (const item of blk.bullets) {
          const li = document.createElement("li");
          renderInline(li, item);
          ul.appendChild(li);
        }
        box.appendChild(ul);
      }
      tagTts(box, [blk.title, blk.body, ...(blk.bullets || [])].filter(Boolean).join(". "), "prose", blk.title || "Note");
      return box;
    }

    function tableBlock(blk) {
      const wrap = document.createElement("div");
      wrap.className = "gp-table-block";
      if (blk.caption && !(pf && blk.problem)) {
        const cap = document.createElement("h3");
        cap.className = "gp-h3";
        renderInline(cap, blk.caption);
        wrap.appendChild(cap);
      }
      const scroll = document.createElement("div");
      scroll.className = "gp-table-wrap";
      scroll.tabIndex = 0;

      const table = document.createElement("table");
      table.className = "gp-table";
      if (Array.isArray(blk.headers) && blk.headers.length) {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        for (const h of blk.headers) {
          const th = document.createElement("th");
          th.scope = "col";
          const safeH = protectTinyUnits(h);
          if (typeof safeH === "string" && safeH.trim().length <= 16 && !/\s/.test(safeH.trim())) {
            th.classList.add("gp-cell-nowrap");
          }
          renderInline(th, safeH);
          tr.appendChild(th);
        }
        thead.appendChild(tr);
        table.appendChild(thead);
      }
      const tbody = document.createElement("tbody");
      for (const row of blk.rows || []) {
        const tr = document.createElement("tr");
        row.forEach((cell, cIdx) => {
          const td = document.createElement(cIdx === 0 ? "th" : "td");
          if (cIdx === 0) td.scope = "row";
          const safeCell = protectTinyUnits(cell);
          if (typeof safeCell === "string" && safeCell.trim().length <= 16 && !/\s/.test(safeCell.trim())) {
            td.classList.add("gp-cell-nowrap");
          }
          renderInline(td, safeCell);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      scroll.appendChild(table);
      wrap.appendChild(scroll);
      if (Array.isArray(blk.vars) && blk.vars.length) {
        wrap.appendChild(buildVarKey(blk.vars));
      }
      if (blk.diagram) {
        appendDiagrams(wrap, blk.diagram);
      }
      if (blk.note) {
        const nt = document.createElement("p");
        nt.className = "gp-table-note";
        renderInline(nt, blk.note);
        tagTts(nt, blk.note, "prose", blk.caption || "Table note");
        wrap.appendChild(nt);
      }
      if (pf && blk.problem) {
        const explainNodes = Array.from(wrap.children);
        return wrapProblemCard({
          topic: blk.caption || "Reference Comparison",
          problem: blk.problem,
          problemCode: blk.problemCode,
          answer: blk.answer,
          walkthrough: blk.walkthrough,
          explainLabel: "Explanation and reference table",
          explainNodes
        });
      }
      return wrap;
    }

    function deepcutsBlock(blk) {
      const wrap = document.createElement("div");
      wrap.className = "gp-deepcuts";
      if (blk.title) {
        const h3 = document.createElement("h3");
        h3.className = "gp-h3";
        renderInline(h3, blk.title);
        wrap.appendChild(h3);
      }
      if (blk.intro) {
        const p = document.createElement("p");
        p.className = "gp-body";
        renderInline(p, blk.intro);
        wrap.appendChild(p);
      }
      const grid = document.createElement("div");
      grid.className = "gp-dc-grid";
      for (const item of blk.items || []) {
        const rows = document.createElement("dl");
        rows.className = "gp-dc-rows";
        const fields = [
          ["In plain English", item.meaning, false],
          ["Real-world use", item.application, false],
          ["Exam twist", item.twist, true]
        ];
        for (const [labelText, valText, isTwist] of fields) {
          if (!valText) continue;
          const row = document.createElement("div");
          row.className = "gp-dc-row";
          const dt = document.createElement("dt");
          dt.className = isTwist ? "gp-dc-key gp-dc-key-twist" : "gp-dc-key";
          dt.textContent = labelText;
          const dd = document.createElement("dd");
          dd.className = "gp-dc-val";
          renderInline(dd, valText);
          row.append(dt, dd);
          rows.appendChild(row);
        }

        if (pf && item.problem) {
          tagTts(rows, fields.map(([lbl, val]) => val ? `${lbl}. ${val}` : "").filter(Boolean).join(" "), "prose", item.term || "Explanation");
          const dcExplain = [rows];
          if (item.diagram) {
            const fig = renderDiagram(item.diagram);
            if (fig) dcExplain.push(fig);
          }
          grid.appendChild(
            wrapProblemCard({
              topic: item.tag ? `${item.tag} · ${item.term}` : item.term,
              problem: item.problem,
              answer: item.answer,
              explainLabel: "Explanation and exam tips",
              explainNodes: dcExplain
            })
          );
          continue;
        }

        const cardEl = document.createElement("article");
        cardEl.className = "gp-dc-card";

        const head = document.createElement("div");
        head.className = "gp-dc-head";
        const term = document.createElement("h4");
        term.className = "gp-dc-term";
        renderInline(term, item.term);
        head.appendChild(term);
        if (item.tag) {
          const tag = document.createElement("span");
          tag.className = "gp-dc-tag";
          tag.textContent = item.tag;
          head.appendChild(tag);
        }
        const dcText = [item.term ? `${item.term}.` : "", ...fields.map(([lbl, val]) => val ? `${lbl}. ${val}` : "")].filter(Boolean).join(" ");
        tagTts(rows, dcText, "prose", item.term || "Term");
        cardEl.append(head, rows);
        if (item.diagram) appendDiagrams(cardEl, item.diagram);
        grid.appendChild(cardEl);
      }
      wrap.appendChild(grid);
      return wrap;
    }

    function inline(tag, className, value) {
      const node = document.createElement(tag);
      node.className = className;
      renderInline(node, value);
      return node;
    }

    function appendMethod(parent, item, includeExample) {
      // Keep equations and examples visible when skimming. A problem already
      // has its own disclosure, and print always gets the full method inline.
      const foldMethod = !ctx.forPrint && includeExample && (item.eq || item.formula || item.formula2);
      const method = foldMethod ? document.createElement("div") : parent;
      if (item.steps?.length) method.append(buildSubList("How to solve", item.steps, true));
      if (item.variations?.length) method.append(buildSubList("Common variations", item.variations, false));
      if (item.bullets?.length) {
        const list = document.createElement("ul");
        list.className = "gp-list";
        for (const bullet of item.bullets) list.append(inline("li", "", bullet));
        tagTts(list, item.bullets.join(" "), "prose", "Key points");
        method.append(list);
      }
      if (includeExample && item.example) {
        const example = buildNoteBox("gp-example", hideSol ? "" : "Worked example: ", item.example);
        tagTts(example, `Worked example. ${item.example}`, "prose", "Worked example");
        parent.append(hideSol ? disclosure("gp-example-toggle", "Worked example", example) : example);
      }
      if (item.trap) {
        const trapBox = buildNoteBox("gp-trap", "Watch out: ", item.trap);
        tagTts(trapBox, `Watch out. ${item.trap}`, "prose", "Watch out");
        method.append(trapBox);
      }
      if (foldMethod && method.childElementCount) {
        method.className = "gp-explain-body";
        parent.append(disclosure("gp-notes", "Steps and exam notes", method));
      }
    }

    function diagramBlock(blk) {
      const spec = blk.diagram || { id: blk.id, caption: blk.caption, title: blk.title, alt: blk.alt };
      const fig = renderDiagram(spec, { hideTitle: Boolean(blk.title) });
      if (!fig) return null;
      const wrap = document.createElement("div");
      wrap.className = "gp-diagram-block";
      if (blk.title) {
        const h3 = document.createElement("h3");
        h3.className = "gp-h3";
        renderInline(h3, blk.title);
        wrap.appendChild(h3);
      }
      wrap.appendChild(fig);
      return wrap;
    }

    function formulaCard(item, equations) {
      const card = document.createElement("div");
      card.className = "gp-fcard";
      if (item.label) card.append(inline("div", "gp-formula-label", item.label));
      for (const equation of equations.filter(Boolean)) {
        const strip = document.createElement("div");
        strip.className = "gp-formula";
        renderMathNode(strip, equation, true);
        tagTts(strip, equation, "eq", item.label || "Formula");
        card.append(strip);
      }
      if (item.vars?.length) card.append(buildVarKey(item.vars));
      if (item.diagram) appendDiagrams(card, item.diagram);
      return card;
    }

    function formulaBlock(item, title) {
      const card = formulaCard(item, [item.eq]);
      const problem = pf && item.problem;
      appendMethod(card, item, !problem);
      if (!problem) return card;
      return wrapProblemCard({
        ...item, topic: item.label || title,
        explainLabel: "Steps and formula", explainNodes: [card]
      });
    }

    function conceptBlock(blk) {
      const card = document.createElement("div");
      card.className = "gp-concept";
      const problem = pf && blk.problem && !blk.formulas?.some(item => item.problem);
      if (problem) {
        if (blk.body) {
          const bodyP = inline("p", "gp-body", blk.body);
          tagTts(bodyP, blk.body, "prose", blk.title || "Overview");
          card.append(bodyP);
        }
      } else if (blk.title || blk.body) {
        const head = document.createElement("div");
        head.className = "gp-concept-head";
        if (blk.title) head.append(inline("h3", "gp-h3", blk.title));
        if (blk.body) head.append(inline("p", "gp-body", blk.body));
        tagTts(head, [blk.title, blk.body].filter(Boolean).join(". "), "prose", blk.title || "Concept");
        card.append(head);
      }
      if (blk.formula || blk.formula2) card.append(formulaCard(blk, [blk.formula, blk.formula2]));
      if (!blk.formula && !blk.formula2 && blk.diagram) appendDiagrams(card, blk.diagram);
      if (blk.formulas?.length) {
        const stack = document.createElement("div");
        stack.className = "gp-fcards";
        for (const item of blk.formulas) stack.append(formulaBlock(item, blk.title));
        card.append(stack);
      }
      if (!blk.formula && !blk.formula2 && blk.vars?.length) card.append(buildVarKey(blk.vars));
      if (blk.code && !(problem && blk.problemCode)) {
        const codePre = buildCodePre(blk.code);
        tagTts(codePre, "See the code example on screen.", "code", blk.title || "Code");
        card.append(codePre);
      }
      appendMethod(card, blk, !problem);
      if (!problem) return card;
      return wrapProblemCard({
        ...blk, topic: blk.title, explainLabel: "Explanation and notes",
        explainNodes: Array.from(card.children)
      });
    }

    const blocks = new Map([
      ["alert", alertBlock], ["table", tableBlock], ["deepcuts", deepcutsBlock],
      ["diagram", diagramBlock], ["concept", conceptBlock]
    ]);
    return block => (blocks.get(block.type) || conceptBlock)(block);
  }

  function buildVarKey(vars) {
    const wrap = document.createElement("div");
    wrap.className = "gp-vars-wrap";
    const head = document.createElement("div");
    head.className = "gp-vars-head";
    head.textContent = "Where";
    const dl = document.createElement("dl");
    dl.className = "gp-vars";
    for (const pair of vars) {
      const dt = document.createElement("dt");
      renderInline(dt, pair[0]);
      const dd = document.createElement("dd");
      renderInline(dd, pair[1]);
      dl.append(dt, dd);
    }
    wrap.append(head, dl);
    if (Array.isArray(vars) && vars.length) {
      wrap.dataset.ttsRaw = vars.map(([k, v]) => `${k}: ${v}`).join(". ");
      wrap.dataset.ttsKind = "vars";
      wrap.dataset.ttsLabel = "Variables";
    }
    return wrap;
  }

  function printStudyGuide(guide) {
    if (!guide) return;
    const sheet = document.getElementById("print-sheet");
    sheet.replaceChildren();
    const wrap = document.createElement("article");
    wrap.className = "ps-guide";
    buildGuidePaperContent(wrap, guide, { forPrint: true });
    sheet.appendChild(wrap);
    setTimeout(() => window.print(), 120);
  }

  // -------------------- Settings: Question Set List --------------------
  function renderSetList() {
    const ul = document.getElementById("set-list");
    if (!ul) return;
    ul.replaceChildren();
    const totalQuestions = state.packs.reduce((sum, p) => sum + p.questions.length, 0);
    const heading = ul.previousElementSibling;
    if (heading && heading.tagName === "H2") {
      heading.textContent = `Question sets (${plural(state.packs.length, "pack")} · ${plural(totalQuestions, "question")})`;
    }
    if (state.packs.length > 6) {
      ul.style.maxHeight = "min(280px, 38dvh)";
      ul.style.overflowY = "auto";
      ul.style.paddingRight = "0.25rem";
    } else {
      ul.style.maxHeight = "";
      ul.style.overflowY = "";
      ul.style.paddingRight = "";
    }
    const frag = document.createDocumentFragment();
    for (const pack of state.packs) {
      const li = document.createElement("li");
      const text = document.createElement("span");
      text.className = "set-text";
      const t = document.createElement("span");
      t.className = "set-title";
      t.textContent = pack.title;
      const m = document.createElement("span");
      m.className = "set-meta";
      const tag = pack.weekTag || pack.subject;
      m.textContent = [plural(pack.questions.length, "question"), tag, pack.isCustom ? "Uploaded" : "Built-in"].filter(Boolean).join(" · ");
      text.append(t, m);
      li.appendChild(text);
      if (pack.isCustom) {
        li.appendChild(makeButton("Remove", "btn btn-ghost btn-sm", () => removeCustomPack(pack.id)));
      }
      frag.appendChild(li);
    }
    ul.appendChild(frag);
  }

  // -------------------- Practice Session Engine --------------------
  function startSession(pack, mode, opts) {
    stopTimer();
    const forceView = opts && (opts.forceView === "paper" || opts.forceView === "card") ? opts.forceView : null;
    const qs = pack.questions.map((q, idx) => ({ ...q, number: idx + 1 }));
    state.session = {
      pack,
      mode, // "tutor" | "exam"
      questions: qs,
      index: 0,
      answers: new Array(qs.length).fill(null),
      checked: new Array(qs.length).fill(false),
      flagged: new Array(qs.length).fill(false),
      elapsedSec: 0,
      limitSec: mode === "exam" ? (pack.recommendedMinutes || 35) * 60 : null,
      paused: false,
      autoPaused: false,
      submitted: false,
      timerId: null,
      view: forceView || getPreferredView(mode),
      struck: qs.map((q) => q.choices.map(() => false)),
      paperBuilt: false
    };

    document.getElementById("practice-summary").hidden = true;
    document.getElementById("practice-active").hidden = false;

    const isExam = mode === "exam";
    document.getElementById("arena-mode-badge").textContent =
      isExam ? "Timed exam" : "Tutor";
    document.getElementById("arena-pack-title").textContent = pack.title;
    document.getElementById("btn-submit-exam").hidden = !isExam;
    document.getElementById("btn-view-results").hidden = true;
    document.getElementById("arena-timer").hidden = !isExam;
    document.getElementById("btn-toggle-timer").hidden = !isExam;
    document.getElementById("btn-reset-timer").hidden = !isExam;
    setSessionPaused(false);

    resetPaper();
    if (isExam) startTimer();
    if (location.hash !== "#/practice") {
      state.returnHash = location.hash || "#/";
      state.pushedPractice = true;
      location.hash = "#/practice";
    }
    showView("practice");
    setArenaView(state.session.view, { persist: !forceView });
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    state.session.timerId = setInterval(() => {
      if (!state.session || state.session.paused || state.session.submitted) return;
      state.session.elapsedSec++;
      updateTimerDisplay();
    }, 1000);
  }

  function stopTimer() {
    if (state.session && state.session.timerId) {
      clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
  }

  function formatTime(sec) {
    const abs = Math.max(0, sec);
    const h = Math.floor(abs / 3600);
    const m = Math.floor((abs % 3600) / 60);
    const s = abs % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function setSessionPaused(paused, opts) {
    const s = state.session;
    if (!s || s.submitted) return;
    s.paused = Boolean(paused);
    s.autoPaused = Boolean(paused && opts && opts.auto);
    const btn = document.getElementById("btn-toggle-timer");
    if (btn) {
      btn.textContent = s.paused ? "Resume" : "Pause";
      btn.setAttribute("aria-pressed", String(s.paused));
    }
    updateTimerDisplay();
  }

  function resetSessionTimer() {
    const s = state.session;
    if (!s || s.mode !== "exam" || s.submitted) return;
    stopTimer();
    s.elapsedSec = 0;
    s.paused = false;
    s.autoPaused = false;
    const btn = document.getElementById("btn-toggle-timer");
    if (btn) {
      btn.textContent = "Pause";
      btn.setAttribute("aria-pressed", "false");
    }
    startTimer();
    showToast(
      s.limitSec
        ? `Exam timer reset to ${formatTime(s.limitSec)} — your answers are still kept.`
        : "Exam timer reset to 00:00 — your answers are still kept."
    );
  }

  function updateTimerDisplay() {
    if (!state.session) return;
    const el = document.getElementById("arena-timer");
    const isPaused = Boolean(state.session.paused && !state.session.submitted);
    let label;
    if (state.session.mode === "exam" && state.session.limitSec) {
      const rem = state.session.limitSec - state.session.elapsedSec;
      label = rem >= 0 ? `Left ${formatTime(rem)}` : `Over +${formatTime(-rem)}`;
    } else {
      label = formatTime(state.session.elapsedSec);
    }
    el.textContent = isPaused ? `Paused · ${label}` : label;
    el.classList.toggle("is-paused", isPaused);
  }

  function renderCurrentQuestion() {
    const s = state.session;
    if (!s) return;
    const q = s.questions[s.index];
    const selected = s.answers[s.index];
    const isChecked = s.checked[s.index];
    const isFlagged = s.flagged[s.index];

    document.getElementById("q-number").textContent = `Question ${s.index + 1} of ${s.questions.length}`;

    // Badges: keep it quiet — subtopic only; reveal the trap type after checking
    const badgesEl = document.getElementById("q-badges");
    badgesEl.replaceChildren();
    badgesEl.appendChild(makeBadge(q.subtopic, "badge-notes"));
    if ((s.mode === "tutor" || s.submitted) && isChecked && q.twistType) {
      badgesEl.appendChild(makeBadge(q.twistType, "badge-warn"));
    }

    const flagBtn = document.getElementById("btn-flag-q");
    flagBtn.setAttribute("aria-pressed", String(isFlagged));
    flagBtn.textContent = isFlagged ? "Flagged" : "Flag";

    renderRichText(document.getElementById("q-prompt"), q.prompt);

    // Choices
    const listEl = document.getElementById("choices-list");
    listEl.replaceChildren();

    q.choices.forEach((choiceText, idx) => {
      const label = document.createElement("label");
      label.className = "choice-item";
      if (selected === idx) label.classList.add("is-selected");
      if (isChecked) {
        label.classList.add("is-locked");
        if (idx === q.answerIndex) label.classList.add("is-correct");
        else if (selected === idx && idx !== q.answerIndex) label.classList.add("is-wrong");
      }

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `q_${q.id}`;
      radio.value = String(idx);
      radio.checked = selected === idx;
      radio.disabled = isChecked;
      radio.addEventListener("change", () => {
        s.answers[s.index] = idx;
        renderCurrentQuestion();
      });

      const letter = document.createElement("span");
      letter.className = "choice-letter";
      letter.textContent = LETTERS[idx] || String(idx + 1);

      const textSpan = document.createElement("span");
      textSpan.className = "choice-text";
      renderRichText(textSpan, choiceText);

      label.append(radio, letter, textSpan);
      listEl.appendChild(label);
    });

    // Buttons
    document.getElementById("btn-prev-q").disabled = s.index === 0;
    document.getElementById("btn-next-q").disabled = s.index === s.questions.length - 1;

    const checkBtn = document.getElementById("btn-check-answer");
    if (s.mode === "exam") {
      checkBtn.textContent = s.index === s.questions.length - 1 ? "Submit Exam" : "Save & Next";
      checkBtn.disabled = false;
    } else if (isChecked) {
      checkBtn.textContent = s.index === s.questions.length - 1 ? "View Drill Summary" : "Next Question";
      checkBtn.disabled = false;
    } else {
      checkBtn.textContent = "Check Answer";
      checkBtn.disabled = selected === null;
    }

    // Feedback panel
    const fb = document.getElementById("feedback-panel");
    if (isChecked) {
      fb.hidden = false;
      const isRight = selected === q.answerIndex;
      const banner = document.getElementById("feedback-banner");
      banner.className = `feedback-banner ${isRight ? "is-correct" : "is-wrong"}`;
      banner.textContent = isRight
        ? `Correct! (${LETTERS[q.answerIndex]})`
        : `Not quite — Correct answer is ${LETTERS[q.answerIndex]} (you picked ${selected === null ? "none" : LETTERS[selected]})`;

      renderRichText(document.getElementById("feedback-solution"), q.solution);
      renderRichText(document.getElementById("feedback-calc"), q.calculatorTip || "No special shortcut needed.");
      renderRichText(document.getElementById("feedback-trap"), q.trap || "Watch sign, unit, and wording details.");
      appendSourceAndGuideRow(fb, q);
    } else {
      fb.hidden = true;
    }

    renderQuestionMap();
  }

  function renderQuestionMap() {
    const s = state.session;
    if (!s) return;

    const answeredCount = s.answers.filter((a) => a !== null).length;
    document.getElementById("nav-answered-count").textContent = `${answeredCount} / ${s.questions.length}`;
    document.getElementById("arena-progress-fill").style.width =
      `${Math.round((answeredCount / s.questions.length) * 100)}%`;

    const grid = document.getElementById("q-map-grid");
    const frag = document.createDocumentFragment();
    s.questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-btn";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Go to question ${idx + 1}`);

      if (idx === s.index) btn.classList.add("is-current");
      if (s.flagged[idx]) btn.classList.add("is-flagged");
      if (s.checked[idx]) {
        btn.classList.add(s.answers[idx] === q.answerIndex ? "is-correct" : "is-wrong");
      } else if (s.answers[idx] !== null) {
        btn.classList.add("is-answered");
      }

      btn.addEventListener("click", () => {
        s.index = idx;
        renderCurrentQuestion();
      });
      frag.appendChild(btn);
    });
    grid.replaceChildren(frag);
  }

  function handlePrimaryArenaAction() {
    const s = state.session;
    if (!s) return;

    if (s.mode === "exam") {
      if (s.index < s.questions.length - 1) {
        s.index++;
        renderCurrentQuestion();
      } else {
        finishAndGradeSession();
      }
      return;
    }

    // Tutor mode
    if (!s.checked[s.index]) {
      const pick = s.answers[s.index];
      if (pick === null) return;
      const q = s.questions[s.index];
      s.checked[s.index] = true;
      recordQuestionAttempt(q.id, pick, pick === q.answerIndex);
      renderCurrentQuestion();
    } else if (s.index < s.questions.length - 1) {
      s.index++;
      renderCurrentQuestion();
    } else {
      finishAndGradeSession();
    }
  }

  function finishAndGradeSession() {
    const s = state.session;
    if (!s) return;

    if (s.submitted) {
      showResultsSummary();
      return;
    }

    if (s.mode === "exam") {
      const unanswered = s.answers.filter((a) => a === null).length;
      if (unanswered && !window.confirm(`You still have ${unanswered} unanswered question(s). Submit exam anyway?`)) return;
    }
    const submittedAt = new Date();
    s.questions.forEach((q, idx) => {
      if (s.mode === "tutor" && (s.checked[idx] || s.answers[idx] === null)) return;
      s.checked[idx] = true;
      recordQuestionAttempt(q.id, s.answers[idx], s.answers[idx] === q.answerIndex, submittedAt);
    });

    s.submitted = true;
    s.paused = true;
    s.autoPaused = false;
    stopTimer();
    document.getElementById("btn-submit-exam").hidden = true;
    document.getElementById("btn-view-results").hidden = false;
    document.getElementById("btn-toggle-timer").hidden = true;
    document.getElementById("btn-reset-timer").hidden = true;
    updateTimerDisplay();

    const correctCount = s.questions.filter((q, i) => s.answers[i] === q.answerIndex).length;
    const total = s.questions.length;
    const pct = Math.round((correctCount / total) * 100);
    const nowIso = submittedAt.toISOString();
    const sessionId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    state.progress.sessions.unshift({
      id: sessionId,
      date: nowIso,
      packId: s.pack.id,
      packTitle: s.pack.shortTitle,
      mode: s.mode,
      score: correctCount,
      total,
      durationSec: s.elapsedSec,
      choiceRemapV1: 1,
      choiceRemapV2: 1,
      items: s.questions.map((q, i) => ({
        id: q.id,
        choice: s.answers[i],
        correct: s.answers[i] === q.answerIndex,
        v: 3
      }))
    });
    state.progress.sessions = state.progress.sessions.slice(0, 100);
    saveProgress({ syncImmediate: true });

    // Paper view stays on the graded paper; card view goes straight to the summary
    const stayOnPaper = s.view === "paper";
    document.getElementById("practice-active").hidden = !stayOnPaper;
    document.getElementById("practice-summary").hidden = stayOnPaper;

    populateSummaryScreen(s, correctCount, total, pct, nowIso);

    if (stayOnPaper) {
      syncAllPaper();
      window.scrollTo({ top: 0, behavior: "instant" });
      showToast(`Graded: ${correctCount} / ${total} (${pct}%). Click Results for full scorecard.`);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function populateSummaryScreen(s, correctCount, total, pct, completedIso) {
    document.getElementById("summary-badge").textContent =
      s.mode === "exam" ? "Timed exam" : "Tutor drill";
    document.getElementById("summary-title").textContent = s.pack.title;
    const dateSuffix = completedIso ? ` · ${formatSessionDate(completedIso)}` : "";
    const timePrefix = s.mode === "exam" || s.elapsedSec > 0 ? `Completed in ${formatTime(s.elapsedSec)} · ` : "";
    document.getElementById("summary-subtitle").textContent =
      `${timePrefix}${correctCount} correct, ${total - correctCount} missed${dateSuffix}.`;
    document.getElementById("summary-pct").textContent = `${pct}%`;
    document.getElementById("summary-frac").textContent = `${correctCount} / ${total}`;

    // Breakdown cards
    const bd = document.getElementById("summary-breakdown");
    bd.replaceChildren();
    const buckets = [
      { label: "In Notes / Handouts", filter: (q) => !/gap|bridge|outside/i.test(q.sourceTag) },
      { label: "Syllabus Bridge Gaps", filter: (q) => /gap|bridge|outside/i.test(q.sourceTag) },
      { label: "Concept / Twist", filter: (q) => q.category === "Concept/Twist" },
      { label: "Computation + Application", filter: (q) => q.category !== "Concept/Twist" }
    ];
    for (const b of buckets) {
      const items = s.questions.map((q, i) => ({ q, i })).filter(({ q }) => b.filter(q));
      if (items.length === 0) continue;
      const right = items.filter(({ q, i }) => s.answers[i] === q.answerIndex).length;
      const card = document.createElement("div");
      card.className = "kpi-card";
      const l = document.createElement("div");
      l.className = "kpi-label";
      l.textContent = b.label;
      const v = document.createElement("div");
      v.className = "kpi-value";
      v.style.fontSize = "1.4rem";
      v.textContent = `${Math.round((right / items.length) * 100)}%`;
      const m = document.createElement("div");
      m.className = "kpi-meta";
      m.textContent = `${right} / ${items.length} correct`;
      card.append(l, v, m);
      bd.appendChild(card);
    }

    const missedCount = total - correctCount;
    document.getElementById("btn-retry-session-missed").disabled = missedCount === 0;
    document.getElementById("btn-summary-pdf-missed").disabled = missedCount === 0;

    state.reviewFilter = "all";
    document.querySelectorAll("[data-review-filter]").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.reviewFilter === "all");
    });
    renderSummaryReviewList();
  }

  function showResultsSummary() {
    closeSheetDrawer();
    document.getElementById("practice-active").hidden = true;
    document.getElementById("practice-summary").hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showGradedPaper() {
    if (!state.session) return;
    document.getElementById("practice-summary").hidden = true;
    document.getElementById("practice-active").hidden = false;
    setArenaView("paper");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // -------------------- Paper Test Booklet + OMR Answer Sheet --------------------
  const PAPER_PAGE_SIZE = 10;
  const SHEET_BLOCK_SIZE = 25;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const RING_PATHS = [
    "M47 9 C38 2 15 3 8 13 C1 23 9 38 28 40 C46 42 57 31 55 18 C53 9 43 5 32 6",
    "M12 10 C22 2 45 3 52 14 C59 26 48 40 29 40 C11 40 2 30 5 18 C7 11 15 6 26 5",
    "M50 13 C44 3 18 1 9 11 C0 21 6 37 26 41 C45 44 58 33 56 20 C55 14 50 9 40 7"
  ];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getPreferredView(mode) {
    try {
      const v = localStorage.getItem(`ree_arena_view_${mode}`);
      if (v === "paper" || v === "card") return v;
    } catch (_) {}
    return mode === "exam" ? "paper" : "card";
  }

  function makePencilRing(variant, cls) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", `pencil-ring ${cls}`);
    svg.setAttribute("viewBox", "0 0 60 44");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", RING_PATHS[variant % RING_PATHS.length]);
    path.setAttribute("pathLength", "100");
    svg.appendChild(path);
    return svg;
  }

  function plainLength(text) {
    return String(text).replace(/\\[a-zA-Z]+/g, "").replace(/[${}\\*`^_]/g, "").length;
  }

  function isQuestionLocked(i) {
    const s = state.session;
    return !s || s.submitted || s.checked[i];
  }

  function resetPaper() {
    document.getElementById("exam-paper").replaceChildren();
    document.getElementById("as-grid").replaceChildren();
    if (state.session) state.session.paperBuilt = false;
    closeSheetDrawer();
  }

  function setArenaView(view, opts) {
    const s = state.session;
    if (!s) return;
    s.view = view;
    if (!opts || opts.persist !== false) {
      try { localStorage.setItem(`ree_arena_view_${s.mode}`, view); } catch (_) {}
    }

    document.querySelectorAll("[data-arena-view]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.arenaView === view));
    });

    const paper = view === "paper";
    document.getElementById("paper-layout").hidden = !paper;
    document.getElementById("card-layout").hidden = paper;

    if (paper) {
      buildPaper();
      syncAllPaper();
    } else {
      closeSheetDrawer();
      renderCurrentQuestion();
    }
  }

  function buildPaper() {
    const s = state.session;
    if (!s || s.paperBuilt) return;

    const paperEl = document.getElementById("exam-paper");
    const gridEl = document.getElementById("as-grid");
    paperEl.replaceChildren();
    gridEl.replaceChildren();

    const total = s.questions.length;
    const pages = Math.ceil(total / PAPER_PAGE_SIZE);
    const paperFrag = document.createDocumentFragment();

    for (let p = 0; p < pages; p++) {
      const sheet = document.createElement("section");
      sheet.className = "ep-sheet";
      sheet.setAttribute("aria-label", `Test paper page ${p + 1} of ${pages}`);
      if (p === 0) sheet.appendChild(buildPaperHeader());

      const cols = document.createElement("div");
      cols.className = "ep-columns";
      const start = p * PAPER_PAGE_SIZE;
      const end = Math.min(total, start + PAPER_PAGE_SIZE);
      for (let i = start; i < end; i++) cols.appendChild(buildPaperQuestion(i));
      sheet.appendChild(cols);

      const foot = document.createElement("div");
      foot.className = "ep-page-foot";
      if (p === pages - 1) {
        const endMark = document.createElement("span");
        endMark.className = "ep-end";
        endMark.textContent = "END";
        foot.appendChild(endMark);
      }
      foot.appendChild(document.createTextNode(`Page ${p + 1}`));
      sheet.appendChild(foot);
      paperFrag.appendChild(sheet);
    }
    paperEl.appendChild(paperFrag);

    document.getElementById("as-sub").textContent =
      `${s.pack.shortTitle || s.pack.title} · ${total} item${total === 1 ? "" : "s"}`;

    const gridFrag = document.createDocumentFragment();
    for (let b = 0; b < Math.ceil(total / SHEET_BLOCK_SIZE); b++) {
      const block = document.createElement("div");
      block.className = "as-block";
      const end = Math.min(total, (b + 1) * SHEET_BLOCK_SIZE);
      for (let i = b * SHEET_BLOCK_SIZE; i < end; i++) block.appendChild(buildSheetRow(i));
      gridFrag.appendChild(block);
    }
    gridEl.appendChild(gridFrag);

    s.paperBuilt = true;
  }

  function buildPaperHeader() {
    const s = state.session;
    const head = document.createElement("header");
    head.className = "ep-header";

    const org = document.createElement("div");
    org.className = "ep-org";
    org.textContent = "REE MASTERY STUDIO — PRACTICE TEST PAPER";

    const row = document.createElement("div");
    row.className = "ep-head-row";
    const title = document.createElement("div");
    title.className = "ep-head-title";
    title.textContent = "Registered Electrical Engineers Review";
    const meta = document.createElement("div");
    meta.textContent = s.mode === "exam"
      ? `${s.pack.shortTitle || s.pack.title} | Time Element: ${s.pack.recommendedMinutes || 35} minutes`
      : `${s.pack.shortTitle || s.pack.title} | Tutor drill (check as you go)`;
    const score = document.createElement("div");
    score.className = "ep-score";
    const scoreLabel = document.createElement("span");
    scoreLabel.textContent = "Score";
    const scoreBox = document.createElement("output");
    scoreBox.className = "ep-score-box";
    scoreBox.id = "ep-score-box";
    scoreBox.setAttribute("aria-label", "Score");
    score.append(scoreLabel, scoreBox);
    row.append(title, meta, score);

    const idRow = document.createElement("div");
    idRow.className = "ep-id-row";
    const nameLabel = document.createElement("label");
    nameLabel.className = "ep-field";
    nameLabel.append(document.createTextNode("Name:"));
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "ep-line";
    nameInput.autocomplete = "name";
    nameInput.spellcheck = false;
    try { nameInput.value = localStorage.getItem("ree_examinee_name") || ""; } catch (_) {}
    nameInput.addEventListener("input", () => {
      try { localStorage.setItem("ree_examinee_name", nameInput.value); } catch (_) {}
    });
    nameLabel.appendChild(nameInput);
    const modeField = document.createElement("span");
    modeField.className = "ep-field";
    modeField.textContent = `Subject: ${s.pack.subject || "REE Review"}`;
    idRow.append(nameLabel, modeField);

    const instr = document.createElement("p");
    instr.className = "ep-instructions";
    instr.textContent = "Choose the correct answer. Shade it on the answer sheet, or click the letter on this paper.";

    head.append(org, row, idRow, instr);
    return head;
  }

  function buildPaperQuestion(i) {
    const s = state.session;
    const q = s.questions[i];

    const sec = document.createElement("article");
    sec.className = "ep-q";
    sec.id = `epq-${i}`;
    sec.style.setProperty("--ring-rot", `${((i * 37) % 9) - 4}deg`);

    const mark = document.createElement("span");
    mark.className = "ep-grade-mark";
    mark.setAttribute("aria-hidden", "true");

    const stem = document.createElement("div");
    stem.className = "ep-q-stem";
    const numBtn = document.createElement("button");
    numBtn.type = "button";
    numBtn.className = "ep-q-num";
    numBtn.setAttribute("aria-pressed", "false");
    numBtn.setAttribute("aria-label", `Question ${i + 1}: circle the number to flag it for review`);
    const numText = document.createElement("span");
    numText.textContent = `${i + 1}.`;
    numBtn.append(numText, makePencilRing(i + 1, "ring-num"));
    numBtn.addEventListener("click", () => toggleFlag(i));

    const prompt = document.createElement("div");
    prompt.className = "ep-q-prompt";
    renderRichText(prompt, q.prompt);
    stem.append(numBtn, prompt);

    const list = document.createElement("div");
    list.className = "ep-choices";
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", `Choices for question ${i + 1}`);
    if (q.choices.length === 4 && q.choices.every((c) => plainLength(c) <= 24)) {
      list.classList.add("is-grid");
    }

    q.choices.forEach((choiceText, ci) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ep-choice";
      btn.dataset.choice = String(ci);
      btn.setAttribute("aria-pressed", "false");

      const letter = document.createElement("span");
      letter.className = "ep-letter";
      const letterText = document.createElement("span");
      letterText.className = "ep-letter-text";
      letterText.textContent = `${LETTERS[ci]}.`;
      letter.append(letterText, makePencilRing(i + ci, "ring-choice"));

      const txt = document.createElement("span");
      txt.className = "ep-choice-text";
      renderInline(txt, choiceText);

      btn.append(letter, txt);
      btn.addEventListener("click", (e) => {
        if (e.altKey) {
          toggleStrike(i, ci);
          return;
        }
        const cur = state.session ? state.session.answers[i] : null;
        selectPaperAnswer(i, cur === ci ? null : ci, "paper");
      });
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleStrike(i, ci);
      });
      list.appendChild(btn);
    });

    const tools = document.createElement("div");
    tools.className = "ep-q-tools";
    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "btn btn-primary btn-sm ep-check";
    checkBtn.textContent = "Check Answer";
    checkBtn.hidden = true;
    checkBtn.addEventListener("click", () => checkPaperQuestion(i));
    tools.appendChild(checkBtn);

    const details = document.createElement("details");
    details.className = "ep-solution";
    details.hidden = true;
    const summary = document.createElement("summary");
    summary.textContent = "Solution, calculator tip & trap";
    const body = document.createElement("div");
    body.className = "ep-solution-body";
    details.append(summary, body);
    details.addEventListener("toggle", () => {
      if (details.open && !details.dataset.rendered) {
        fillPaperSolution(body, q);
        details.dataset.rendered = "1";
      }
    });

    sec.append(mark, stem, list, tools, details);
    sec.addEventListener("pointerdown", () => setCurrentQuestion(i, false));
    sec.addEventListener("focusin", () => setCurrentQuestion(i, false));
    return sec;
  }

  function fillPaperSolution(body, q) {
    body.replaceChildren();

    const ans = document.createElement("p");
    ans.className = "ep-sol-answer";
    ans.appendChild(document.createTextNode(`Answer: ${LETTERS[q.answerIndex]}. `));
    renderInline(ans, q.choices[q.answerIndex]);

    const tags = document.createElement("div");
    tags.className = "q-badges";
    tags.appendChild(makeBadge(q.subtopic, "badge-notes"));
    const isGap = /gap|bridge|outside/i.test(q.sourceTag);
    tags.appendChild(makeBadge(q.sourceTag, isGap ? "badge-gap" : "badge-notes"));
    if (q.twistType) tags.appendChild(makeBadge(`Twist: ${q.twistType}`, "badge-warn"));

    const sol = document.createElement("div");
    renderRichText(sol, q.solution);

    const grid = document.createElement("div");
    grid.className = "feedback-grid";
    const calc = document.createElement("div");
    calc.className = "callout callout-calc";
    const calcTitle = document.createElement("strong");
    calcTitle.textContent = "Calculator Tip";
    const calcBody = document.createElement("div");
    renderRichText(calcBody, q.calculatorTip || "No special shortcut needed.");
    calc.append(calcTitle, calcBody);
    const trap = document.createElement("div");
    trap.className = "callout callout-trap";
    const trapTitle = document.createElement("strong");
    trapTitle.textContent = "Board-Exam Trap";
    const trapBody = document.createElement("div");
    renderRichText(trapBody, q.trap || "Watch sign, unit, and wording details.");
    trap.append(trapTitle, trapBody);
    grid.append(calc, trap);

    body.append(ans, tags, sol, grid);
    appendSourceAndGuideRow(body, q);
  }

  function findGuideIdForQuestion(q) {
    if (!q || !Array.isArray(q.path)) return null;
    for (let i = 1; i < q.path.length; i++) {
      if (TOPIC_GUIDE_MAP[q.path[i]]) return TOPIC_GUIDE_MAP[q.path[i]];
    }
    return null;
  }

  function appendSourceAndGuideRow(container, q) {
    if (!container || !q) return;
    const prev = container.querySelector(".q-source-guide-row");
    if (prev) prev.remove();

    const row = document.createElement("div");
    row.className = "q-source-guide-row muted small";
    row.hidden = true;

    const label = document.createElement("strong");
    label.textContent = "Source & Guide: ";
    row.appendChild(label);

    let hasAny = false;
    const guideId = findGuideIdForQuestion(q);
    if (guideId) {
      const g = state.guides.find((x) => x.id === guideId);
      const a = document.createElement("a");
      a.className = "q-sg-link";
      a.href = `#/guides/${encodeURIComponent(guideId)}`;
      a.textContent = g ? `${g.code || g.title}` : "Study Guide";
      row.appendChild(a);
      hasAny = true;
    }

    if (hasAny) row.hidden = false;
    container.appendChild(row);

    if (isResourcesLibraryAvailable() && window.REEResourceLibrary && typeof window.REEResourceLibrary.getResourcesForQuestion === "function") {
      window.REEResourceLibrary.getResourcesForQuestion(q).then((items) => {
        if (!Array.isArray(items) || items.length === 0) return;
        for (const it of items.slice(0, 3)) {
          if (row.childElementCount > 1) row.appendChild(document.createTextNode(" · "));
          const a = document.createElement("a");
          a.className = "q-sg-link";
          a.href = `#/resources/${encodeURIComponent(it.id)}`;
          a.textContent = it.title || it.id;
          row.appendChild(a);
        }
        row.hidden = false;
      }).catch(() => {});
    }
  }

  function buildSheetRow(i) {
    const s = state.session;
    const q = s.questions[i];

    const row = document.createElement("div");
    row.className = "as-row";
    row.id = `asr-${i}`;

    const num = document.createElement("button");
    num.type = "button";
    num.className = "as-num";
    num.textContent = String(i + 1);
    num.setAttribute("aria-label", `Go to question ${i + 1} on the test paper`);
    num.addEventListener("click", () => setCurrentQuestion(i, true));

    const group = document.createElement("div");
    group.className = "as-bubbles";
    group.setAttribute("role", "radiogroup");
    group.setAttribute("aria-label", `Answer for question ${i + 1}`);

    q.choices.forEach((_, ci) => {
      const lab = document.createElement("label");
      lab.className = "as-bubble";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `as-q${i}`;
      input.value = String(ci);
      const face = document.createElement("span");
      face.textContent = LETTERS[ci];
      input.addEventListener("click", () => {
        const cur = state.session ? state.session.answers[i] : null;
        selectPaperAnswer(i, cur === ci ? null : ci, "sheet");
      });
      lab.append(input, face);
      group.appendChild(lab);
    });

    const mark = document.createElement("span");
    mark.className = "as-mark";
    mark.setAttribute("aria-hidden", "true");

    row.append(num, group, mark);
    return row;
  }

  function selectPaperAnswer(i, ci, origin) {
    const s = state.session;
    if (!s) return;
    if (isQuestionLocked(i)) {
      syncSheetRow(i, false);
      return;
    }
    s.answers[i] = ci;
    if (ci !== null && s.struck[i]) s.struck[i][ci] = false;

    setCurrentQuestion(i, origin === "sheet" || origin === "key");
    syncPaperQuestion(i);
    syncSheetRow(i, origin === "paper" || origin === "key");
    updatePaperProgress();
  }

  function setCurrentQuestion(i, scrollPaper) {
    const s = state.session;
    if (!s) return;
    const prev = s.index;
    s.index = i;
    if (prev !== i) {
      document.getElementById(`epq-${prev}`)?.classList.remove("is-current");
      document.getElementById(`asr-${prev}`)?.classList.remove("is-current");
    }
    const sec = document.getElementById(`epq-${i}`);
    const row = document.getElementById(`asr-${i}`);
    sec?.classList.add("is-current");
    row?.classList.add("is-current");
    if (scrollPaper && sec) {
      sec.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
    if (row) scrollWithin(document.getElementById("as-grid-wrap"), row);
  }

  function scrollWithin(container, el) {
    if (!container || !el) return;
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < c.top + 4) container.scrollTop -= c.top - r.top + 24;
    else if (r.bottom > c.bottom - 4) container.scrollTop += r.bottom - c.bottom + 24;
  }

  function toggleFlag(i) {
    const s = state.session;
    if (!s) return;
    s.flagged[i] = !s.flagged[i];
    syncPaperQuestion(i);
    syncSheetRow(i, false);
  }

  function toggleStrike(i, ci) {
    const s = state.session;
    if (!s || isQuestionLocked(i) || s.answers[i] === ci) return;
    s.struck[i][ci] = !s.struck[i][ci];
    syncPaperQuestion(i);
  }

  function checkPaperQuestion(i) {
    const s = state.session;
    if (!s || s.mode !== "tutor" || s.checked[i] || s.answers[i] === null) return;
    const q = s.questions[i];
    s.checked[i] = true;
    recordQuestionAttempt(q.id, s.answers[i], s.answers[i] === q.answerIndex);
    syncPaperQuestion(i);
    syncSheetRow(i, false);
    updatePaperProgress();
    const det = document.querySelector(`#epq-${i} .ep-solution`);
    if (det) det.open = true;
  }

  function syncPaperQuestion(i) {
    const s = state.session;
    const sec = document.getElementById(`epq-${i}`);
    if (!s || !sec) return;
    const q = s.questions[i];
    const sel = s.answers[i];
    const graded = s.submitted || s.checked[i];

    sec.classList.toggle("is-flagged", s.flagged[i]);
    sec.querySelector(".ep-q-num").setAttribute("aria-pressed", String(s.flagged[i]));

    sec.querySelectorAll(".ep-choice").forEach((btn) => {
      const ci = Number(btn.dataset.choice);
      btn.classList.toggle("is-selected", sel === ci);
      btn.setAttribute("aria-pressed", String(sel === ci));
      btn.classList.toggle("is-struck", Boolean(s.struck[i] && s.struck[i][ci]) && sel !== ci);
      btn.classList.toggle("is-key", graded && ci === q.answerIndex);
      if (graded) btn.setAttribute("aria-disabled", "true");
      else btn.removeAttribute("aria-disabled");
    });

    sec.classList.toggle("is-graded", graded);
    sec.classList.toggle("is-right", graded && sel === q.answerIndex);
    sec.classList.toggle("is-wrong", graded && sel !== null && sel !== q.answerIndex);
    sec.classList.toggle("is-blank", graded && sel === null);
    sec.querySelector(".ep-grade-mark").textContent = graded ? (sel === q.answerIndex ? "✓" : "✗") : "";

    sec.querySelector(".ep-check").hidden = !(s.mode === "tutor" && !graded && sel !== null);
    sec.querySelector(".ep-solution").hidden = !graded;
  }

  function syncSheetRow(i, scrollSheet) {
    const s = state.session;
    const row = document.getElementById(`asr-${i}`);
    if (!s || !row) return;
    const q = s.questions[i];
    const sel = s.answers[i];
    const graded = s.submitted || s.checked[i];

    row.querySelectorAll(".as-bubble").forEach((lab, ci) => {
      const input = lab.querySelector("input");
      input.checked = sel === ci;
      input.disabled = graded;
      lab.classList.toggle("is-key", graded && ci === q.answerIndex);
    });

    row.classList.toggle("is-answered", sel !== null);
    row.classList.toggle("is-flagged", s.flagged[i]);
    row.classList.toggle("is-right", graded && sel === q.answerIndex);
    row.classList.toggle("is-wrong", graded && sel !== null && sel !== q.answerIndex);
    row.classList.toggle("is-blank", graded && sel === null);
    row.querySelector(".as-mark").textContent = graded ? (sel === q.answerIndex ? "✓" : "✗") : "";

    if (scrollSheet) scrollWithin(document.getElementById("as-grid-wrap"), row);
  }

  function syncAllPaper() {
    const s = state.session;
    if (!s || !s.paperBuilt) return;
    s.questions.forEach((_, i) => {
      syncPaperQuestion(i);
      syncSheetRow(i, false);
    });
    setCurrentQuestion(s.index, false);
    updatePaperProgress();
  }

  function updatePaperProgress() {
    const s = state.session;
    if (!s) return;
    const total = s.questions.length;
    const answered = s.answers.filter((a) => a !== null).length;
    const checkedIdx = s.questions.map((_, i) => i).filter((i) => s.checked[i]);
    const right = checkedIdx.filter((i) => s.answers[i] === s.questions[i].answerIndex).length;

    let countText = `${answered} / ${total} shaded`;
    if (s.mode === "tutor" && checkedIdx.length > 0) countText += ` · ${right} / ${checkedIdx.length} correct so far`;
    document.getElementById("as-count").textContent = countText;
    document.getElementById("arena-progress-fill").style.width = `${Math.round((answered / total) * 100)}%`;

    const scoreBox = document.getElementById("ep-score-box");
    if (scoreBox) {
      if (s.submitted) scoreBox.textContent = `${right}/${total}`;
      else if (s.mode === "tutor" && checkedIdx.length > 0) scoreBox.textContent = `${right}/${checkedIdx.length}`;
      else scoreBox.textContent = "";
    }

    const submitBtn = document.getElementById("btn-sheet-submit");
    if (s.submitted) submitBtn.textContent = "View Results Summary";
    else submitBtn.textContent = s.mode === "exam" ? "Submit Answer Sheet" : "Finish Drill";
  }

  function moveCurrentQuestion(delta) {
    const s = state.session;
    if (!s) return;
    const next = Math.min(s.questions.length - 1, Math.max(0, s.index + delta));
    setCurrentQuestion(next, true);
  }

  function openSheetDrawer() {
    document.getElementById("answer-sheet").classList.add("is-open");
    document.getElementById("btn-sheet-toggle").setAttribute("aria-expanded", "true");
    document.getElementById("btn-sheet-close").focus();
  }

  function closeSheetDrawer() {
    document.getElementById("answer-sheet").classList.remove("is-open");
    document.getElementById("btn-sheet-toggle").setAttribute("aria-expanded", "false");
  }

  function handlePaperKeys(e) {
    const s = state.session;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toUpperCase();

    if (["A", "B", "C", "D"].includes(key) || ["1", "2", "3", "4"].includes(e.key)) {
      const ci = ["A", "B", "C", "D"].includes(key) ? LETTERS.indexOf(key) : Number(e.key) - 1;
      if (ci < s.questions[s.index].choices.length && !isQuestionLocked(s.index)) {
        e.preventDefault();
        selectPaperAnswer(s.index, ci, "key");
      }
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      moveCurrentQuestion(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveCurrentQuestion(-1);
    } else if (key === "F") {
      toggleFlag(s.index);
    } else if (e.key === "Enter" && s.mode === "tutor") {
      const tag = document.activeElement?.tagName;
      if (tag !== "BUTTON" && tag !== "SUMMARY" && tag !== "A") {
        e.preventDefault();
        checkPaperQuestion(s.index);
      }
    }
  }

  function renderSummaryReviewList() {
    const s = state.session;
    if (!s) return;
    const container = document.getElementById("summary-review-list");
    container.replaceChildren();

    const items = s.questions
      .map((q, i) => ({ q, i, pick: s.answers[i], flagged: s.flagged[i] }))
      .filter(({ q, pick, flagged }) => {
        if (state.reviewFilter === "missed") return pick !== q.answerIndex;
        if (state.reviewFilter === "flagged") return flagged;
        return true;
      });

    if (items.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = "No questions match this filter.";
      container.appendChild(p);
      return;
    }

    for (const { q, i, pick } of items) {
      const isRight = pick === q.answerIndex;
      const card = document.createElement("article");
      card.className = `review-card ${isRight ? "is-correct" : "is-wrong"}`;

      const head = document.createElement("div");
      head.className = "q-badges";
      head.style.marginBottom = "0.55rem";
      head.appendChild(makeBadge(`#${i + 1}`, "badge-notes"));
      head.appendChild(makeBadge(isRight ? "Correct" : "Missed", isRight ? "badge-good" : "badge-bad"));
      head.appendChild(makeBadge(q.subtopic, "badge-notes"));
      const isGap = /gap|bridge|outside/i.test(q.sourceTag);
      head.appendChild(makeBadge(q.sourceTag, isGap ? "badge-gap" : "badge-notes"));
      if (q.twistType) head.appendChild(makeBadge(q.twistType, "badge-warn"));
      card.appendChild(head);

      const stem = document.createElement("div");
      stem.style.fontWeight = "600";
      stem.style.marginBottom = "0.5rem";
      renderRichText(stem, q.prompt);
      card.appendChild(stem);

      const ansLine = document.createElement("div");
      ansLine.className = "small";
      ansLine.style.marginBottom = "0.65rem";
      const yourText = pick === null ? "Skipped" : `${LETTERS[pick]}. `;
      const youSpan = document.createElement("span");
      youSpan.textContent = `Your answer: ${yourText}`;
      if (pick !== null) renderInline(youSpan, q.choices[pick]);
      const sep = document.createTextNode("  |  Correct: ");
      const corSpan = document.createElement("strong");
      corSpan.textContent = `${LETTERS[q.answerIndex]}. `;
      renderInline(corSpan, q.choices[q.answerIndex]);
      ansLine.append(youSpan, sep, corSpan);
      card.appendChild(ansLine);

      const sol = document.createElement("div");
      sol.className = "small";
      sol.style.marginBottom = "0.55rem";
      renderRichText(sol, q.solution);
      card.appendChild(sol);

      if (q.trap) {
        const trapBox = document.createElement("div");
        trapBox.className = "callout callout-trap";
        const st = document.createElement("strong");
        st.textContent = "Trap / Takeaway";
        const body = document.createElement("div");
        renderRichText(body, q.trap);
        trapBox.append(st, body);
        card.appendChild(trapBox);
      }

      container.appendChild(card);
    }
  }

  // -------------------- Weak-Spot Report Generator --------------------
  function copyWeakSpotReport(specificQuestions = null) {
    const missed = specificQuestions || getMissedQuestions();
    if (missed.length === 0) {
      showToast("No missed questions yet — great job!");
      return;
    }

    const bySub = new Map();
    for (const q of missed) {
      const list = bySub.get(q.subtopic) || [];
      list.push(q);
      bySub.set(q.subtopic, list);
    }

    const lines = [
      `REE Weak-Spot Report (${missed.length} missed item${missed.length === 1 ? "" : "s"}):`,
      ""
    ];
    for (const [sub, qs] of bySub.entries()) {
      const twists = [...new Set(qs.map((q) => q.twistType).filter(Boolean))].join(", ");
      const tags = [...new Set(qs.map((q) => q.sourceTag))].join(", ");
      lines.push(`- ${sub} (${qs.length} missed) | Traps: ${twists || "General"} | Source: ${tags}`);
    }
    lines.push("");
    lines.push("Please explain these mistakes simply and generate a fresh Python-verified follow-up JSON pack targeting ONLY these weak subtopics.");

    const text = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Weak-spot report copied! Paste it into chat anytime."),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Weak-spot report copied!"); }
    catch (_) { showToast("Could not access clipboard."); }
    ta.remove();
  }

  // -------------------- PDF / Print Export Engine --------------------
  function collectPdfScopes() {
    const scopes = new Map();
    const root = buildTree();

    if (state.session) {
      scopes.set("__session__", { group: "Current drill", label: state.session.pack.title, pack: state.session.pack });
    }
    scopes.set("mock::we6_cebu_100", {
      group: "Exams",
      label: "Weekly Exam 6 — EE Cebu (50 Math & 50 ESAS, 100)",
      pack: weeklyExam6MockPack()
    });
    scopes.set("mock::we6_new_90", {
      group: "Exams",
      label: "Weekly Exam 6 — New Topics Drill (90)",
      pack: weeklyExam6DrillPack()
    });
    for (const mock of getMockExams()) {
      scopes.set(`mock::${mock.name}`, {
        group: "Exams",
        label: `${mock.title} mock exam (${mock.questions.length})`,
        pack: mockPack(mock)
      });
    }
    const missed = getMissedQuestions();
    if (missed.length > 0) {
      scopes.set("__missed__", { group: "Review", label: `My mistakes (${missed.length})`, pack: missedPack() });
    }
    const addNode = (node, group, depth) => {
      const indent = depth > 0 ? "\u2003".repeat(depth) : "";
      const label = depth === 0 ? `All ${node.label}` : nodeTitle(node);
      scopes.set(nodeKey(node), { group, label: `${indent}${label} (${node.questions.length})`, pack: nodePack(node) });
      if (depth < 2) {
        for (const kid of sortedChildren(node)) {
          if (!isLeaf(kid)) addNode(kid, group, depth + 1);
        }
      }
    };
    for (const subj of sortedChildren(root)) addNode(subj, subj.label, 0);

    state.pdfScopes = scopes;
    return scopes;
  }

  function syncPdfTime() {
    const scope = state.pdfScopes.get(document.getElementById("pdf-pack-select").value);
    if (scope) document.getElementById("pdf-time-input").value = `${scope.pack.recommendedMinutes} minutes`;
  }

  function openPdfModal(defaultKey = null) {
    const sel = document.getElementById("pdf-pack-select");
    sel.replaceChildren();
    const scopes = collectPdfScopes();

    const groups = new Map();
    for (const [key, scope] of scopes) {
      if (!groups.has(scope.group)) {
        const og = document.createElement("optgroup");
        og.label = scope.group;
        groups.set(scope.group, og);
        sel.appendChild(og);
      }
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = scope.label;
      groups.get(scope.group).appendChild(opt);
    }

    if (defaultKey && scopes.has(defaultKey)) {
      sel.value = defaultKey;
    } else if (scopes.has("__session__")) {
      sel.value = "__session__";
    }
    syncPdfTime();
    document.getElementById("dialog-pdf").showModal();
  }

  function renderAndPrintPdf() {
    const selVal = document.getElementById("pdf-pack-select").value;
    const mode = document.getElementById("pdf-content-mode").value;
    const cols = document.getElementById("pdf-columns").value;
    const nameVal = document.getElementById("pdf-name-input").value.trim();
    const timeVal = document.getElementById("pdf-time-input").value.trim() || "35 minutes";

    const scope = state.pdfScopes.get(selVal);
    if (!scope) return;
    const title = scope.pack.title;
    const subject = scope.pack.subject;
    const questions = scope.pack.questions;

    const sheet = document.getElementById("print-sheet");
    sheet.replaceChildren();

    // Header
    const header = document.createElement("div");
    header.className = "ps-header";

    const top = document.createElement("div");
    top.className = "ps-header-top";
    const titleBlock = document.createElement("div");
    const org = document.createElement("div");
    org.className = "ps-org";
    org.textContent = "REE Board Exam Practice Sheet";
    const hTitle = document.createElement("div");
    hTitle.className = "ps-title";
    hTitle.textContent = `${title} (${questions.length} Items)`;
    titleBlock.append(org, hTitle);

    const scoreBox = document.createElement("div");
    scoreBox.className = "ps-score-box";
    scoreBox.textContent = "Score:";
    top.append(titleBlock, scoreBox);

    const metaRow = document.createElement("div");
    metaRow.className = "ps-meta-row";
    const m1 = document.createElement("span");
    m1.textContent = `Name: ${nameVal || "____________________________"}`;
    const m2 = document.createElement("span");
    m2.textContent = `Subject: ${subject}`;
    const m3 = document.createElement("span");
    m3.textContent = `Time Element: ${timeVal}`;
    metaRow.append(m1, m2, m3);

    header.append(top, metaRow);
    sheet.appendChild(header);

    // Questions list
    const qWrap = document.createElement("div");
    qWrap.className = `ps-questions ${cols}`;

    questions.forEach((q, idx) => {
      const qDiv = document.createElement("div");
      qDiv.className = "ps-q";

      const stem = document.createElement("div");
      stem.className = "ps-q-stem";
      const num = document.createElement("span");
      num.className = "ps-q-num";
      num.textContent = `${idx + 1}. `;
      stem.appendChild(num);
      const bodySpan = document.createElement("span");
      renderRichText(bodySpan, q.prompt);
      stem.appendChild(bodySpan);
      qDiv.appendChild(stem);

      const ul = document.createElement("ul");
      ul.className = "ps-choices";
      q.choices.forEach((c, cIdx) => {
        const li = document.createElement("li");
        const ltr = document.createElement("strong");
        ltr.textContent = `${LETTERS[cIdx]}. `;
        const cSpan = document.createElement("span");
        renderRichText(cSpan, c);
        li.append(ltr, cSpan);
        ul.appendChild(li);
      });
      qDiv.appendChild(ul);
      qWrap.appendChild(qDiv);
    });
    sheet.appendChild(qWrap);

    // Optional Answer Key / Solutions
    if (mode === "with-key" || mode === "with-solutions") {
      const keySec = document.createElement("div");
      keySec.className = "ps-key-section";

      const kh = document.createElement("h2");
      kh.className = "ps-key-heading";
      kh.textContent = `Answer Key — ${title}`;
      keySec.appendChild(kh);

      const kGrid = document.createElement("div");
      kGrid.className = "ps-key-grid";
      questions.forEach((q, idx) => {
        const chip = document.createElement("div");
        chip.className = "ps-key-chip";
        chip.textContent = `${idx + 1}. ${LETTERS[q.answerIndex]}`;
        kGrid.appendChild(chip);
      });
      keySec.appendChild(kGrid);

      if (mode === "with-solutions") {
        questions.forEach((q, idx) => {
          const item = document.createElement("div");
          item.className = "ps-sol-item";

          const meta = document.createElement("div");
          meta.className = "ps-sol-meta";
          meta.textContent = `Q${idx + 1} · Answer: ${LETTERS[q.answerIndex]} · ${q.subtopic} · [${q.sourceTag}]`;
          item.appendChild(meta);

          const sol = document.createElement("div");
          renderRichText(sol, q.solution);
          item.appendChild(sol);

          if (q.trap) {
            const tr = document.createElement("div");
            tr.style.marginTop = "3px";
            tr.style.fontStyle = "italic";
            tr.textContent = "Trap: ";
            renderInline(tr, q.trap);
            item.appendChild(tr);
          }
          keySec.appendChild(item);
        });
      }
      sheet.appendChild(keySec);
    }

    document.getElementById("dialog-pdf").close();
    setTimeout(() => window.print(), 120);
  }

  // -------------------- Import / Export Custom Packs & Progress --------------------
  function importPackFromText(rawText) {
    const errEl = document.getElementById("import-error");
    errEl.hidden = true;
    try {
      const parsed = JSON.parse(rawText);
      const pack = { ...validatePack(parsed), isCustom: true };
      const existing = safeGet(STORAGE_PACKS, []).filter((p) => p.id !== pack.id);
      existing.push(pack);
      safeSet(STORAGE_PACKS, existing);
      loadAllPacks();
      refreshStudy();
      renderSetList();
      scheduleCloudSync({ immediate: true });
      document.getElementById("import-json-text").value = "";
      document.getElementById("dialog-import").close();
      showToast(`Loaded "${pack.shortTitle}" (${pack.questions.length} questions)`);
    } catch (err) {
      errEl.textContent = `Invalid JSON pack: ${err.message}`;
      errEl.hidden = false;
    }
  }

  function removeCustomPack(packId) {
    if (!window.confirm("Remove this uploaded question set?")) return;
    const updated = safeGet(STORAGE_PACKS, []).filter((p) => p.id !== packId);
    safeSet(STORAGE_PACKS, updated);
    loadAllPacks();
    refreshStudy();
    renderSetList();
    showToast("Question set removed.");
  }

  function downloadJsonFile(filename, dataObj) {
    const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  // -------------------- DOM Helpers --------------------
  function makeBadge(text, extraClass) {
    const s = document.createElement("span");
    s.className = `badge ${extraClass || ""}`.trim();
    s.textContent = text;
    return s;
  }

  function makeButton(text, className, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = className;
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  // -------------------- Event Wiring --------------------
  function wireEvents() {
    document.getElementById("goal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const percent = document.getElementById("mastery-goal").valueAsNumber;
      state.progress.goal = { percent, updatedAt: Date.now() };
      const saved = saveProgress({ syncImmediate: true });
      document.getElementById("dialog-progress").close();
      refreshStudy();
      document.querySelector(".home-goal")?.focus({ preventScroll: true });
      if (saved) showToast(`Mastery goal saved at ${percent}%`);
    });

    document.getElementById("drill-form").addEventListener("submit", (e) => {
      if (e.submitter?.value !== "start") return;
      const subject = document.getElementById("drill-subject").value;
      const count = Number(document.getElementById("drill-count").value);
      const scope = subject ? state.tree.children.get(subject) : state.tree;
      if (scope?.questions.length) {
        startSession(weakestDrillPack(scope, count), "tutor", { forceView: "paper" });
      }
    });

    // Arena back / results done
    document.getElementById("btn-arena-back").addEventListener("click", leavePractice);
    document.getElementById("btn-summary-home").addEventListener("click", leavePractice);

    // Review filters
    document.querySelectorAll("[data-review-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.reviewFilter = pill.dataset.reviewFilter;
        document.querySelectorAll("[data-review-filter]").forEach((p) =>
          p.classList.toggle("is-active", p === pill)
        );
        renderSummaryReviewList();
      });
    });

    // Arena controls
    document.getElementById("btn-prev-q").addEventListener("click", () => {
      if (state.session && state.session.index > 0) {
        state.session.index--;
        renderCurrentQuestion();
      }
    });
    document.getElementById("btn-next-q").addEventListener("click", () => {
      if (state.session && state.session.index < state.session.questions.length - 1) {
        state.session.index++;
        renderCurrentQuestion();
      }
    });
    document.getElementById("btn-check-answer").addEventListener("click", handlePrimaryArenaAction);
    document.getElementById("btn-submit-exam").addEventListener("click", finishAndGradeSession);
    document.getElementById("btn-flag-q").addEventListener("click", () => {
      if (!state.session) return;
      state.session.flagged[state.session.index] = !state.session.flagged[state.session.index];
      renderCurrentQuestion();
    });
    document.getElementById("btn-toggle-timer").addEventListener("click", () => {
      if (!state.session || state.session.mode !== "exam" || state.session.submitted) return;
      setSessionPaused(!state.session.paused, { auto: false });
    });
    document.getElementById("btn-reset-timer").addEventListener("click", resetSessionTimer);

    // Auto-pause active timed exam timer whenever the user leaves the tab or locks screen
    document.addEventListener("visibilitychange", () => {
      const s = state.session;
      if (!s || s.mode !== "exam" || s.submitted) return;
      const arenaActive = document.getElementById("view-practice").classList.contains("is-active");
      if (!arenaActive) return;

      if (document.hidden) {
        if (!s.paused) setSessionPaused(true, { auto: true });
      } else if (s.paused && s.autoPaused) {
        showToast("Timer auto-paused while you were away — click Resume when ready.");
      }
    });
    window.addEventListener("pagehide", () => {
      const s = state.session;
      if (s && s.mode === "exam" && !s.submitted && !s.paused) {
        setSessionPaused(true, { auto: true });
      }
    });

    // Summary actions
    document.getElementById("btn-retry-session-missed").addEventListener("click", () => {
      const s = state.session;
      if (!s) return;
      const missed = s.questions.filter((q, i) => s.answers[i] !== q.answerIndex);
      if (missed.length === 0) return;
      startSession({
        id: `${s.pack.id}_missed`,
        title: `${s.pack.shortTitle} — Missed Retry`,
        shortTitle: `${s.pack.shortTitle} Retry`,
        subject: s.pack.subject,
        recommendedMinutes: Math.max(8, missed.length * 2),
        questions: missed
      }, "tutor");
    });

    document.getElementById("btn-summary-copy-report").addEventListener("click", () => {
      const s = state.session;
      if (!s) return;
      const missed = s.questions.filter((q, i) => s.answers[i] !== q.answerIndex);
      copyWeakSpotReport(missed);
    });

    document.getElementById("btn-summary-pdf-missed").addEventListener("click", () => {
      openPdfModal("__missed__");
    });

    // Modal triggers
    document.getElementById("btn-settings-upload").addEventListener("click", () => {
      document.getElementById("import-error").hidden = true;
      document.getElementById("dialog-import").showModal();
    });
    document.getElementById("btn-open-pdf").addEventListener("click", () => {
      if (state.currentGuide && document.getElementById("view-guides").classList.contains("is-active")) {
        printStudyGuide(state.currentGuide);
      } else if (state.session && document.getElementById("view-practice").classList.contains("is-active")) {
        openPdfModal("__session__");
      } else if (state.currentNode && state.currentNode.path.length > 0) {
        openPdfModal(nodeKey(state.currentNode));
      } else {
        openPdfModal();
      }
    });

    // Study Guide reader controls
    document.getElementById("guide-layout").addEventListener("change", (event) => {
      state.guideLayout = event.target.value;
      try { localStorage.setItem("ree_guide_layout", state.guideLayout); } catch (_) {}
      if (state.currentGuide) renderGuidePaper(state.currentGuide.id);
    });
    const guideOptions = document.getElementById("btn-guide-options");
    guideOptions.addEventListener("click", () => {
      guideOptions.setAttribute("aria-expanded", String(guideOptions.getAttribute("aria-expanded") !== "true"));
    });
    document.querySelectorAll("[data-guide-mode]").forEach((btn) => {
      btn.addEventListener("click", () => applyGuideMode(btn.dataset.guideMode));
    });
    const hideSolBtn = document.getElementById("btn-guide-hide-solutions");
    if (hideSolBtn) {
      hideSolBtn.addEventListener("click", toggleGuideSolutions);
    }
    document.querySelectorAll("[data-guide-size]").forEach((btn) => {
      btn.addEventListener("click", () => applyGuideSize(btn.dataset.guideSize));
    });
    document.getElementById("btn-guide-print").addEventListener("click", () => {
      if (state.currentGuide) printStudyGuide(state.currentGuide);
    });
    window.addEventListener("beforeprint", () => {
      const sheet = document.getElementById("print-sheet");
      const guidesView = document.getElementById("view-guides");
      if (sheet && guidesView && guidesView.classList.contains("is-active") && state.currentGuide && !sheet.childElementCount) {
        const wrap = document.createElement("article");
        wrap.className = "ps-guide";
        buildGuidePaperContent(wrap, state.currentGuide, { forPrint: true });
        sheet.appendChild(wrap);
      }
    });
    window.addEventListener("afterprint", () => {
      const sheet = document.getElementById("print-sheet");
      if (sheet) sheet.replaceChildren();
    });
    document.getElementById("btn-open-settings").addEventListener("click", () => {
      syncThemeUI();
      renderSetList();
      updateCloudSyncUI();
      document.getElementById("dialog-settings").showModal();
    });

    // Import dialog handlers
    const fileInput = document.getElementById("import-file-input");
    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importPackFromText(String(reader.result || ""));
      reader.readAsText(file);
      fileInput.value = "";
    });

    const dz = document.getElementById("import-dropzone");
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("is-dragover"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("is-dragover"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("is-dragover");
      const file = e.dataTransfer.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importPackFromText(String(reader.result || ""));
      reader.readAsText(file);
    });

    document.getElementById("btn-confirm-import").addEventListener("click", () => {
      const txt = document.getElementById("import-json-text").value.trim();
      if (!txt) {
        const err = document.getElementById("import-error");
        err.textContent = "Choose a .json file or paste valid JSON first.";
        err.hidden = false;
        return;
      }
      importPackFromText(txt);
    });

    document.getElementById("btn-download-template").addEventListener("click", () => {
      downloadJsonFile("ree_question_pack_template.json", {
        id: "custom_drill_01",
        title: "Sample REE Drill",
        subject: "Mathematics",
        recommendedMinutes: 20,
        description: "Replace with your questions.",
        codes: { "Numerical Methods": "Math 11" },
        questions: [
          {
            id: "sample-01",
            path: ["Mathematics", "Numerical Methods", "Numerical Integration", "Simpson's Rule"],
            subtopic: "Simpson's Rule",
            category: "Concept/Twist",
            twistType: "Edge-Case Trap",
            sourceTag: "Syllabus Bridge Gap",
            prompt: "Why does Simpson's $1/3$ Rule fail when using $n = 5$ equal subintervals?",
            choices: [
              "Because it requires an **even** number of subintervals.",
              "Because it only integrates linear functions.",
              "Because $h$ must be an integer.",
              "Because it diverges for polynomials."
            ],
            answerIndex: 0,
            solution: "Simpson's $1/3$ Rule fits parabolas across pairs of subintervals, so $n$ must be even.",
            calculatorTip: "Count panels $n = (b-a)/h$ before choosing $1/3$ vs $3/8$.",
            trap: "Students apply Simpson's $1/3$ when $n$ is odd instead of combining with $3/8$ or Trapezoidal."
          }
        ]
      });
    });

    // PDF scope switch updates the suggested time limit
    document.getElementById("pdf-pack-select").addEventListener("change", syncPdfTime);

    // PDF trigger
    document.getElementById("btn-trigger-print").addEventListener("click", renderAndPrintPdf);

    // Settings handlers
    document.querySelectorAll('input[name="theme-scheme"]').forEach((r) => {
      r.addEventListener("change", () => { if (r.checked) applyScheme(r.value); });
    });

    document.getElementById("btn-export-progress").addEventListener("click", () => {
      downloadJsonFile(`ree_mastery_backup_${new Date().toISOString().slice(0, 10)}.json`, state.progress);
      showToast("Progress backup downloaded!");
    });

    const progInput = document.getElementById("progress-import-input");
    progInput.addEventListener("change", () => {
      const file = progInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          if (!parsed?.questions || typeof parsed.questions !== "object") throw new Error("Bad format");
          restoreProgress({ ...parsed, goal: parsed.goal ?? state.progress.goal });
          if (parsed.goal && state.progress.goal) state.progress.goal.updatedAt = Date.now();
          const saved = saveProgress({ syncImmediate: true });
          refreshStudy();
          if (saved) showToast("Progress backup restored!");
        } catch (_) {
          showToast("Invalid progress backup file.");
        }
      };
      reader.readAsText(file);
      progInput.value = "";
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (!window.confirm("Clear progress, results, and practice activity? Your goal and uploaded sets will stay.")) return;
      restoreProgress({ goal: state.progress.goal });
      const saved = saveProgress({ skipCloud: true });
      if (state.cloud.dbBound && state.cloud.syncKey) {
        syncWithCloud("reset", { silent: true });
      }
      refreshStudy();
      document.getElementById("dialog-settings").close();
      if (saved) showToast("Progress cleared.");
    });

    wireCloudSyncEvents();

    // Paper / card layout switch + answer sheet controls
    document.querySelectorAll("[data-arena-view]").forEach((btn) => {
      btn.addEventListener("click", () => setArenaView(btn.dataset.arenaView));
    });
    document.getElementById("btn-view-results").addEventListener("click", showResultsSummary);
    document.getElementById("btn-back-to-paper").addEventListener("click", showGradedPaper);
    document.getElementById("btn-sheet-submit").addEventListener("click", finishAndGradeSession);
    document.getElementById("btn-sheet-toggle").addEventListener("click", () => {
      if (document.getElementById("answer-sheet").classList.contains("is-open")) closeSheetDrawer();
      else openSheetDrawer();
    });
    document.getElementById("btn-sheet-close").addEventListener("click", () => {
      closeSheetDrawer();
      document.getElementById("btn-sheet-toggle").focus();
    });

    // Keyboard shortcuts in Practice Arena
    document.addEventListener("keydown", (e) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape" && document.getElementById("answer-sheet").classList.contains("is-open")) {
        closeSheetDrawer();
        document.getElementById("btn-sheet-toggle").focus();
        return;
      }
      const arena = document.getElementById("view-practice");
      if (!arena.classList.contains("is-active") || !state.session || state.session.submitted) return;
      if (document.getElementById("practice-active").hidden) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      const s = state.session;
      if (s.view === "paper") {
        handlePaperKeys(e);
        return;
      }
      const key = e.key.toUpperCase();

      if (!s.checked[s.index] && ["A", "B", "C", "D", "1", "2", "3", "4"].includes(key)) {
        const idx = ["A", "B", "C", "D"].includes(key) ? LETTERS.indexOf(key) : Number(key) - 1;
        if (idx >= 0 && idx < s.questions[s.index].choices.length) {
          s.answers[s.index] = idx;
          renderCurrentQuestion();
        }
      } else if (e.key === "ArrowRight" && s.index < s.questions.length - 1) {
        s.index++;
        renderCurrentQuestion();
      } else if (e.key === "ArrowLeft" && s.index > 0) {
        s.index--;
        renderCurrentQuestion();
      } else if (key === "F") {
        s.flagged[s.index] = !s.flagged[s.index];
        renderCurrentQuestion();
      } else if (e.key === "Enter") {
        const btn = document.getElementById("btn-check-answer");
        if (!btn.disabled) {
          e.preventDefault();
          handlePrimaryArenaAction();
        }
      }
    });
  }

  // -------------------- Cloudflare D1 (SQLite) Cloud Sync --------------------
  function getStoredSyncKey() {
    try {
      return String(localStorage.getItem(STORAGE_SYNC_KEY) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function setStoredSyncKey(key) {
    state.cloud.syncKey = key;
    try {
      if (key) localStorage.setItem(STORAGE_SYNC_KEY, key);
      else localStorage.removeItem(STORAGE_SYNC_KEY);
    } catch (_) {}
  }

  function updateCloudSyncUI() {
    const c = state.cloud;
    const pill = document.getElementById("btn-sync-status");
    const pillLbl = document.getElementById("sync-pill-label");
    const statusEl = document.getElementById("sync-status-text");
    const input = document.getElementById("sync-key-input");
    const connectBtn = document.getElementById("btn-sync-connect");
    const nowBtn = document.getElementById("btn-sync-now");
    const discBtn = document.getElementById("btn-sync-disconnect");
    const errEl = document.getElementById("sync-error-msg");

    if (!statusEl || !pill) return;

    statusEl.classList.remove("is-good", "is-error");
    pill.classList.remove("is-synced", "is-syncing", "is-warn", "is-error");

    if (!c.httpHosted) {
      pill.hidden = true;
      statusEl.textContent =
        "Offline mode (opened directly from disk). Progress saves locally in this browser. Deploy to Cloudflare Pages with D1 SQLite to sync across devices.";
      connectBtn.disabled = true;
      nowBtn.hidden = true;
      discBtn.hidden = true;
      return;
    }

    if (c.localPortable) {
      pill.hidden = true;
      statusEl.textContent =
        "Local desktop mode (Start_REE_Studio.bat). Progress saves in this browser; open your live Cloudflare URL to sync across devices via D1 SQLite.";
      connectBtn.disabled = true;
      nowBtn.hidden = true;
      discBtn.hidden = true;
      return;
    }

    if (!c.apiReachable) {
      pill.hidden = true;
      statusEl.textContent =
        "Local browser storage active. Deploy to Cloudflare Pages with a D1 SQLite database binding named DB to sync anywhere.";
      connectBtn.disabled = true;
      nowBtn.hidden = true;
      discBtn.hidden = true;
      return;
    }

    pill.hidden = false;

    if (!c.dbBound) {
      pill.classList.add("is-warn");
      pillLbl.textContent = "Setup DB";
      statusEl.textContent =
        "Cloudflare Worker is live, but no D1 SQLite database is attached yet. Add your D1 database binding named DB in wrangler.jsonc and push.";
      connectBtn.disabled = true;
      nowBtn.hidden = true;
      discBtn.hidden = true;
      return;
    }

    connectBtn.disabled = c.syncing;
    if (c.syncKey && input && !input.value) {
      input.value = c.syncKey;
    }

    if (c.syncing) {
      pill.classList.add("is-syncing");
      pillLbl.textContent = "Syncing…";
      statusEl.textContent = "Syncing progress & exam history with Cloudflare D1 SQLite…";
    } else if (c.lastError) {
      pill.classList.add("is-error");
      pillLbl.textContent = "Sync issue";
      statusEl.textContent = c.lastError;
      statusEl.classList.add("is-error");
    } else if (c.syncKey && c.lastSyncedAt) {
      const when = formatSessionDate(c.lastSyncedAt);
      pill.classList.add("is-synced");
      pillLbl.textContent = "Synced";
      statusEl.textContent = `Connected to Cloudflare D1 SQLite · Last synced ${when || "just now"}.`;
      statusEl.classList.add("is-good");
    } else if (c.syncKey) {
      pill.classList.add("is-warn");
      pillLbl.textContent = "Connect";
      statusEl.textContent = "Passphrase saved — click Sync now to sync with Cloudflare D1 SQLite.";
    } else {
      pillLbl.textContent = "Cloud Sync";
      statusEl.textContent =
        "Cloudflare D1 SQLite is ready. Enter a personal passphrase (6+ characters) to sync scores and exam history across devices.";
    }

    const connected = Boolean(c.syncKey);
    connectBtn.hidden = connected;
    nowBtn.hidden = !connected;
    nowBtn.disabled = c.syncing;
    discBtn.hidden = !connected;
    if (errEl && !c.lastError) errEl.hidden = true;
  }

  function scheduleCloudSync(opts) {
    const c = state.cloud;
    if (!c.dbBound || !c.syncKey) return;
    clearTimeout(c.syncTimer);
    const delay = opts && opts.immediate ? 120 : 1600;
    c.syncTimer = setTimeout(() => {
      syncWithCloud("merge", { silent: true });
    }, delay);
  }

  async function postSync(syncKey, body) {
    const res = await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Sync-Key": syncKey },
      body,
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || `Sync failed (HTTP ${res.status}).`);
    return data;
  }

  async function syncWithCloud(action = "merge", opts = {}) {
    const c = state.cloud;
    if (!c.dbBound || !c.syncKey) return false;
    if (c.syncing) {
      if (c.pendingSync !== "reset") c.pendingSync = action;
      return false;
    }

    const revision = progressRevision;
    const syncKey = c.syncKey;
    c.syncing = true;
    c.lastError = null;
    updateCloudSyncUI();

    try {
      const { activity: localDays, ...progress } = state.progress;
      const today = activity.dayKey(new Date());
      const merge = action === "merge" || action === "push";
      if (localDays[today]) progress.activity = { [today]: localDays[today] };
      const payload = merge ? { action, progress, customPacks: safeGet(STORAGE_PACKS, []) } : { action };
      let body = JSON.stringify(payload);
      if (merge && progress.activity && new TextEncoder().encode(body).length > 1_500_000) {
        delete progress.activity;
        body = JSON.stringify(payload);
      }
      let data = await postSync(syncKey, body);
      if (merge && data.progress?.activity) {
        for (const batch of activity.pendingBatches(localDays, data.progress.activity)) {
          if (syncKey !== c.syncKey || revision !== progressRevision) break;
          data = await postSync(syncKey, JSON.stringify({ action: "merge", progress: { activity: batch } }));
        }
      }

      // Never replace an answer or a goal saved while this request was in flight.
      if (syncKey !== c.syncKey) return false;
      if (revision !== progressRevision) {
        c.pendingSync ||= "merge";
        return false;
      }
      if (data.progress && typeof data.progress === "object") {
        const remote = data.progress;
        const days = remote.activity ?? state.progress.activity;
        restoreProgress({
          ...remote,
          goal: remote.goal ?? state.progress.goal,
          // Older profiles have only sessions and last-seen question records.
          activity: Object.keys(days).length ? days : undefined
        }, true);
        saveProgress({ skipCloud: true });
      }

      if (Array.isArray(data.customPacks) && data.customPacks.length > 0) {
        const localById = new Map(safeGet(STORAGE_PACKS, []).map((p) => [p.id, p]));
        let changed = false;
        for (const p of data.customPacks) {
          if (p && p.id && !localById.has(p.id)) {
            localById.set(p.id, p);
            changed = true;
          }
        }
        if (changed) {
          safeSet(STORAGE_PACKS, Array.from(localById.values()));
          loadAllPacks();
          renderSetList();
        }
      }

      c.lastSyncedAt = data.syncedAt || new Date().toISOString();
      c.lastError = null;
      refreshStudy();
      if (!opts.silent) showToast("Synced with Cloudflare SQLite!");
      return true;
    } catch (err) {
      const msg =
        err && err.name === "TimeoutError"
          ? "Cloud sync timed out — your local progress is still saved."
          : (err && err.message) || "Could not reach cloud sync.";
      c.lastError = msg;
      if (!opts.silent) showToast(msg);
      return false;
    } finally {
      c.syncing = false;
      updateCloudSyncUI();
      if (c.pendingSync) {
        const pending = c.pendingSync;
        c.pendingSync = null;
        clearTimeout(c.syncTimer);
        syncWithCloud(pending, { silent: true });
      }
    }
  }

  function isResourcesLibraryAvailable() {
    return !state.cloud.httpHosted || !state.cloud.healthChecked || state.cloud.libraryBound;
  }

  function syncResourcesVisibility() {
    const link = document.querySelector('.top-nav-link[data-nav="resources"]');
    const show = isResourcesLibraryAvailable();
    if (link) link.hidden = !show;
    if (!show) {
      document.getElementById("view-resources")?.replaceChildren();
      if (location.hash === "#/resources" || location.hash.startsWith("#/resources/")) {
        location.replace("#/");
      }
    }
  }

  async function probeCloudBackend() {
    const c = state.cloud;
    c.syncKey = getStoredSyncKey();
    updateCloudSyncUI();
    if (!c.httpHosted) return;

    try {
      const res = await fetch("/api/health", {
        method: "GET",
        cache: "no-store",
        signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined
      });
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      if (!data || !data.mode) return;
      c.healthChecked = true;
      c.libraryBound = Boolean(data.libraryBound);
      syncResourcesVisibility();
      if (String(data.mode).startsWith("portable-")) {
        c.localPortable = true;
        updateCloudSyncUI();
        return;
      }
      c.apiReachable = true;
      c.dbBound = Boolean(data.dbBound);
      c.accessCodeRequired = Boolean(data.accessCodeRequired);
      updateCloudSyncUI();

      if (c.dbBound && c.syncKey) {
        syncWithCloud("merge", { silent: true });
      }
    } catch (_) {
      // Static server or offline — silently remain in local browser storage mode
    }
  }

  function wireCloudSyncEvents() {
    const pill = document.getElementById("btn-sync-status");
    const form = document.getElementById("cloud-sync-form");
    const input = document.getElementById("sync-key-input");
    const toggleBtn = document.getElementById("btn-toggle-sync-key");
    const nowBtn = document.getElementById("btn-sync-now");
    const discBtn = document.getElementById("btn-sync-disconnect");
    const errEl = document.getElementById("sync-error-msg");

    if (pill) {
      pill.addEventListener("click", () => {
        renderSetList();
        syncThemeUI();
        updateCloudSyncUI();
        document.getElementById("dialog-settings").showModal();
        if (input && !state.cloud.syncKey) input.focus();
      });
    }

    if (toggleBtn && input) {
      toggleBtn.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        toggleBtn.setAttribute("aria-pressed", String(show));
        toggleBtn.setAttribute("aria-label", show ? "Hide sync passphrase" : "Show sync passphrase");
        toggleBtn.textContent = show ? "Hide" : "Show";
      });
    }

    if (input && errEl) {
      input.addEventListener("input", () => {
        input.removeAttribute("aria-invalid");
        errEl.hidden = true;
      });
    }

    if (form && input && errEl) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const key = input.value.trim();
        if (key.length < 6) {
          input.setAttribute("aria-invalid", "true");
          errEl.textContent = "Please enter a sync passphrase of at least 6 characters.";
          errEl.hidden = false;
          input.focus();
          return;
        }
        errEl.hidden = true;
        setStoredSyncKey(key);
        const ok = await syncWithCloud("merge", { silent: false });
        if (!ok && state.cloud.lastError) {
          input.setAttribute("aria-invalid", "true");
          errEl.textContent = state.cloud.lastError;
          errEl.hidden = false;
          if (/invalid access code/i.test(state.cloud.lastError)) {
            setStoredSyncKey("");
          }
          updateCloudSyncUI();
        }
      });
    }

    if (nowBtn) {
      nowBtn.addEventListener("click", () => syncWithCloud("merge", { silent: false }));
    }

    if (discBtn && input) {
      discBtn.addEventListener("click", () => {
        clearTimeout(state.cloud.syncTimer);
        setStoredSyncKey("");
        state.cloud.lastSyncedAt = null;
        state.cloud.lastError = null;
        input.value = "";
        updateCloudSyncUI();
        showToast("Cloud sync disconnected. Local progress kept in this browser.");
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      if (!state.cloud.dbBound || !state.cloud.syncKey || state.cloud.syncing) return;
      const last = Date.parse(state.cloud.lastSyncedAt || "") || 0;
      if (Date.now() - last > 30_000) {
        syncWithCloud("merge", { silent: true });
      }
    });
  }

  // -------------------- Boot --------------------
  function init() {
    const topbar = document.querySelector(".topbar");
    if (topbar && "ResizeObserver" in window) {
      new ResizeObserver(() => {
        document.documentElement.style.setProperty("--topbar-h", `${topbar.offsetHeight}px`);
      }).observe(topbar);
    }
    initDialogEnhancements();
    loadAllPacks();
    loadAllGuides();
    loadProgress();
    syncThemeUI();
    wireEvents();
    activity.watchSize(() => state.progress.activity);
    watchHomeDates();
    window.addEventListener("hashchange", route);
    if (location.hash === "#/practice") location.replace("#/");
    route();
    probeCloudBackend();
  }

  init();
})();
