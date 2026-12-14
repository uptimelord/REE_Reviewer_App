/* Study Guides local Kokoro-82M reader with Heart + Skip Equations default and session caching. */
(() => {
  const PREFS_KEY = "ree_tts_prefs_v1";
  const SPEEDS = [0.75, 0.9, 1, 1.25, 1.5, 1.75, 2];
  const VOICE_LABELS = {
    af_heart: "Heart",
    af_bella: "Bella",
    am_michael: "Michael",
    bm_george: "George",
  };

  function loadPrefs() {
    const defaults = { voice: "af_heart", mathMode: "skip", speed: 1.0, autoTurn: true, pauseAnswer: false };
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        voice: VOICE_LABELS[parsed.voice] ? parsed.voice : "af_heart",
        mathMode: parsed.mathMode === "spoken" ? "spoken" : "skip",
        speed: SPEEDS.includes(Number(parsed.speed)) ? Number(parsed.speed) : 1.0,
        autoTurn: parsed.autoTurn !== false,
        pauseAnswer: parsed.pauseAnswer === true,
      };
    } catch (_) {
      return defaults;
    }
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function basicBrowserClean(text) {
    return String(text || "")
      .replace(/\$\$[\s\S]*?\$\$/g, " ")
      .replace(/\$[^$\n]+?\$/g, " ")
      .replace(/[`*_\\{}]/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  async function sha256Hex(input) {
    const bytes = new TextEncoder().encode(String(input || ""));
    const buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  const state = {
    prefs: loadPrefs(),
    guide: null,
    paper: null,
    notebook: null,
    hideSolutions: false,
    mode: "problem",
    queue: [],
    currentIndex: -1,
    activeEl: null,
    isOpen: false,
    isPlaying: false,
    isAutoTurning: false,
    useBrowserFallback: false,
    sessionId: 0,
    audio: new Audio(),
    blobCache: new Map(), // key -> objectUrl | "empty"
    inFlight: new Map(),  // key -> Promise
    abortCtrl: null,
    statusInfo: null,
    engineCheck: null,
    finished: false,
    utterance: null,
    pausedSpeech: false,
    trigger: null,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)"),
  };

  const byId = id => document.getElementById(id);
  const reader = byId("guides-reader");
  const bar = byId("guide-tts-bar");
  const listen = byId("btn-guide-listen");
  const play = byId("tts-play-pause");
  const track = byId("tts-now-label");
  const status = byId("tts-status-text");
  const seek = byId("tts-seek");
  const speed = byId("tts-speed-btn");
  const options = byId("tts-options-popover");
  const settings = byId("tts-opts-btn");
  const fallback = byId("tts-fallback-row");
  const voice = byId("tts-voice-select");
  const skipEq = byId("tts-skip-eq");
  const autoTurn = byId("tts-auto-turn");
  const pauseAnswer = byId("tts-pause-answer");
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const { audio } = state;

  function cacheKey(item) {
    return `${state.prefs.voice}|${state.prefs.mathMode}|${item.kind}|${item.raw}`;
  }

  function clearBlobCache() {
    for (const val of state.blobCache.values()) {
      if (val && val !== "empty" && typeof val === "string" && val.startsWith("blob:")) {
        try { URL.revokeObjectURL(val); } catch (_) {}
      }
    }
    state.blobCache.clear();
    state.inFlight.clear();
  }

  function showPassage(el, forceTurn = false) {
    if (!el) return;
    const notes = el.closest("details.gp-notes");
    if (notes) notes.open = true;
    if ((forceTurn || state.prefs.autoTurn) && state.notebook) {
      state.isAutoTurning = true;
      try {
        state.notebook.goToElement(el);
      } finally {
        state.isAutoTurning = false;
      }
    }
    if (el.getClientRects().length) {
      el.scrollIntoView({ block: "nearest", behavior: state.reducedMotion.matches ? "instant" : "smooth" });
    }
  }

  function setHighlight(el) {
    state.activeEl?.classList.remove("is-tts-speaking");
    state.activeEl = el;
    el?.classList.add("is-tts-speaking");
  }

  function setAction(button, name, icon) {
    button.title = name;
    button.setAttribute("aria-label", name);
    if (icon) button.querySelector("use").setAttribute("href", "#icon-" + icon);
  }

  function setMini(mini) {
    bar.classList.toggle("is-mini", mini);
    const fold = byId("tts-fold");
    fold.setAttribute("aria-expanded", String(!mini));
    setAction(fold, mini ? "Expand player" : "Minimize player");
  }

  function setOptions(open) {
    options.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
    if (open) voice.focus({ preventScroll: true });
  }

  function measureBar() {
    reader.style.setProperty("--player-height", bar.getBoundingClientRect().height + "px");
  }

  function timeLabel(seconds) {
    const s = Math.floor(seconds);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  // Browser speech has no media clock. Its slider navigates passages instead.
  function updateTimeline() {
    const speech = state.useBrowserFallback;
    const ready = audio.hasAttribute("src") && Number.isFinite(audio.duration) && audio.duration > 0;
    const total = speech ? state.queue.length : ready ? audio.duration : 0;
    const position = speech ? state.currentIndex + 1 : ready ? audio.currentTime : 0;
    const start = speech ? 1 : 0;
    const elapsed = speech ? String(position) : timeLabel(position);
    const duration = speech ? String(total) : ready ? timeLabel(total) : "–:––";
    seek.disabled = total <= start;
    seek.min = start;
    seek.max = total || 1;
    seek.step = speech ? "1" : "0.1";
    seek.value = position;
    seek.style.setProperty("--played", (total > start ? (position - start) / (total - start) * 100 : 0) + "%");
    seek.setAttribute("aria-label", speech ? "Passage in guide" : "Position in current passage");
    seek.setAttribute("aria-valuetext", elapsed + " of " + duration);
    byId("tts-elapsed").textContent = elapsed;
    byId("tts-duration").textContent = duration;
  }

  function showTitle(item) {
    const text = (item?.label || state.guide?.title || "Study guide").replace(/\*\*|\x60/g, "");
    if (track.dataset.label === text) return;
    track.dataset.label = text;
    track.replaceChildren();
    for (const part of text.split(/(\$[^$\n]+\$)/g)) {
      if (part.startsWith("$") && part.endsWith("$") && window.katex) {
        const formula = document.createElement("span");
        window.katex.render(part.slice(1, -1), formula, { output: "html", throwOnError: false });
        track.append(formula);
      } else {
        track.append(part);
      }
    }
    setAction(track, "Show passage · " + track.textContent);
  }

  function syncUi(message) {
    const { isOpen, isPlaying, currentIndex, queue, prefs } = state;
    const opening = isOpen && bar.hidden;
    bar.hidden = !isOpen;
    reader.classList.toggle("has-tts-bar", isOpen);
    if (opening || !isOpen) measureBar();
    const action = isPlaying ? "Pause audio" : state.finished ? "Replay guide" : "Play audio";
    setAction(play, action, isPlaying ? "audio-pause" : "audio-play");
    setAction(listen, isOpen ? action : "Listen to this guide", isPlaying ? "audio-pause" : "volume");
    listen.toggleAttribute("data-playing", isPlaying);
    listen.querySelector("span").textContent = isPlaying ? "Pause" : isOpen ? "Play" : "Listen";
    for (const button of reader.querySelectorAll(".tts-card-play.is-active")) {
      button.classList.remove("is-active");
      setAction(button, "Listen from here", "volume");
    }
    const card = state.activeEl?.closest(".gp-prob-card, .gp-dc-card, .gp-concept, .gp-sec");
    const active = card?.querySelector(":scope > .gp-prob-box > .gp-prob-meta > .tts-card-play, :scope > :is(.gp-sec-head,.gp-concept-head,.gp-dc-head) > .tts-card-play");
    if (active) {
      active.classList.add("is-active");
      setAction(active, action, isPlaying ? "audio-pause" : "audio-play");
    }
    byId("tts-prev").disabled = currentIndex <= 0;
    byId("tts-next").disabled = currentIndex >= queue.length - 1;
    showTitle(queue[currentIndex]);
    if (message !== undefined) {
      const progress = !message && !state.useBrowserFallback;
      status.toggleAttribute("data-count", progress);
      status.textContent = progress ? (currentIndex + 1) + " / " + queue.length : message || "Browser voice";
    }
    speed.value = String(prefs.speed);
    byId("tts-speed-label").textContent = prefs.speed + "×";
    voice.value = state.useBrowserFallback ? "browser" : prefs.voice;
    skipEq.checked = state.useBrowserFallback || prefs.mathMode === "skip";
    skipEq.closest("label").hidden = state.useBrowserFallback;
    autoTurn.checked = prefs.autoTurn;
    autoTurn.closest("label").hidden = !state.notebook;
    pauseAnswer.checked = prefs.pauseAnswer;
    pauseAnswer.closest("label").hidden = !state.paper?.querySelector(".gp-sol-answer");
    updateEngineMeta();
    updateTimeline();
  }

  function updateEngineMeta() {
    const info = state.statusInfo;
    const meta = byId("tts-engine-meta");
    if (state.useBrowserFallback) {
      meta.textContent = "Browser voice skips equations. Drag the slider to jump between passages.";
    } else if (!info) {
      meta.textContent = "Checking audio…";
    } else if (info.available) {
      meta.textContent = info.mode === "cloudflare-r2-cache"
        ? "Recordings may vary by voice and equation setting."
        : "Your device prepares new recordings as you listen.";
    } else {
      meta.textContent = info.reason === "file" ? "Open Start_REE_Studio.bat to use recorded voices." : "Recorded voices are unavailable right now.";
    }
  }

  function offerBrowser(message) {
    state.isPlaying = false;
    setHighlight(null);
    byId("tts-fallback-msg").textContent = message;
    byId("tts-use-browser").hidden = !canSpeak || state.useBrowserFallback;
    fallback.hidden = false;
    setMini(false);
    syncUi("Unavailable");
  }

  async function checkLocalTts() {
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      state.statusInfo = { available: false, reason: "file" };
      updateEngineMeta();
      return state.statusInfo;
    }
    try {
      const res = await fetch("/api/tts/status", { cache: "no-store", signal: AbortSignal.timeout?.(8000) });
      if (!res.ok) {
        state.statusInfo = { available: false, reason: `http-${res.status}` };
      } else {
        state.statusInfo = await res.json();
      }
    } catch (_) {
      state.statusInfo = { available: false, reason: "network" };
    }
    updateEngineMeta();
    return state.statusInfo;
  }

  function collectQueue() {
    if (!state.paper) return [];
    const nodes = Array.from(state.paper.querySelectorAll("[data-tts-raw]"));
    return nodes
      .filter((el) => {
        if (el.closest(".turning-leaf")) return false;
        const kind = el.dataset.ttsKind || "prose";
        if ((state.useBrowserFallback || state.prefs.mathMode === "skip") && (kind === "eq" || kind === "vars")) return false;
        if (state.hideSolutions) {
          const sol = el.closest("details.gp-sol-details");
          if (sol && !sol.open) return false;
        }
        return true;
      })
      .map((el) => ({
        el,
        raw: el.dataset.ttsRaw || "",
        kind: el.dataset.ttsKind || "prose",
        label: el.dataset.ttsLabel || "",
      }));
  }

  function fetchAudioForItem(item, signal) {
    const key = cacheKey(item);
    if (state.blobCache.has(key)) return Promise.resolve(state.blobCache.get(key));
    if (state.inFlight.has(key)) return state.inFlight.get(key);

    const p = (async () => {
      let res;
      if (state.statusInfo?.mode === "cloudflare-r2-cache") {
        const hash = await sha256Hex(
          `v2|${state.prefs.voice}|${state.prefs.mathMode}|${item.kind}|${String(item.raw || "").trim()}`
        );
        res = await fetch(`/api/tts/clip/${hash}.mp3`, { signal });
        if (res.status === 429) {
          const err = new Error("Free-tier R2 cap reached");
          err.code = "CAP_REACHED";
          throw err;
        }
        if (res.status === 404) {
          const err = new Error("Audio clip not uploaded to R2 yet");
          err.code = "CLIP_MISSING";
          throw err;
        }
      } else {
        res = await fetch("/api/tts/speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: item.raw,
            kind: item.kind,
            voice: state.prefs.voice,
            mathMode: state.prefs.mathMode,
          }),
          signal,
        });
      }
      if (res.status === 204) {
        state.blobCache.set(key, "empty");
        return "empty";
      }
      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`);
      }
      const blob = await res.blob();
      if (signal?.aborted || state.inFlight.get(key) !== p) throw new DOMException("Cancelled", "AbortError");
      const url = URL.createObjectURL(blob);
      state.blobCache.set(key, url);
      return url;
    })().finally(() => {
      if (state.inFlight.get(key) === p) state.inFlight.delete(key);
    });

    state.inFlight.set(key, p);
    return p;
  }

  function prefetchAround(idx) {
    if (!state.statusInfo?.available || state.useBrowserFallback) return;
    for (const offset of [1, 2]) {
      const nextItem = state.queue[idx + offset];
      if (nextItem) {
        fetchAudioForItem(nextItem).catch(() => {});
      }
    }
  }

  function resetPlayback() {
    state.sessionId++;
    state.isPlaying = false;
    state.finished = false;
    state.abortCtrl?.abort();
    state.abortCtrl = null;
    audio.onended = audio.onerror = null;
    audio.pause();
    if (audio.hasAttribute("src")) {
      audio.removeAttribute("src");
      audio.load();
    }
    if (state.utterance) {
      window.speechSynthesis.cancel();
      if (state.pausedSpeech) window.speechSynthesis.resume();
      state.utterance = null;
    }
    state.pausedSpeech = false;
    fallback.hidden = true;
    setHighlight(null);
  }

  function speakWithBrowser(item, session) {
    const text = basicBrowserClean(item.raw);
    if (!text) return advance(item);
    const speech = new SpeechSynthesisUtterance(text);
    state.utterance = speech;
    speech.rate = state.prefs.speed;
    speech.onend = () => {
      if (session !== state.sessionId || !state.isPlaying) return;
      state.utterance = null;
      advance(item);
    };
    speech.onerror = () => {
      if (session !== state.sessionId) return;
      resetPlayback();
      offerBrowser("Browser voice stopped. Press play to try again.");
    };
    syncUi("");
    window.speechSynthesis.speak(speech);
  }

  function advance(item) {
    // Revealing or hiding a solution can change the queue during a passage.
    state.queue = collectQueue();
    const next = state.queue.findIndex(q => item.el.compareDocumentPosition(q.el) & Node.DOCUMENT_POSITION_FOLLOWING);
    if (next < 0) {
      resetPlayback();
      state.finished = true;
      state.currentIndex = state.queue.length - 1;
      syncUi("Guide complete");
      return;
    }
    if (state.prefs.pauseAnswer && state.queue[next].el.matches(".gp-sol-answer")) {
      resetPlayback();
      state.currentIndex = next;
      syncUi("Answer ready");
      return;
    }
    playIndex(next);
  }

  async function playIndex(idx) {
    if (!state.queue[idx]) return;
    resetPlayback();
    const session = state.sessionId;
    state.currentIndex = idx;
    state.isOpen = true;
    state.isPlaying = true;
    const item = state.queue[idx];
    setHighlight(item.el);
    syncUi("");
    showPassage(item.el);
    if (state.useBrowserFallback) return speakWithBrowser(item, session);

    const loading = setTimeout(() => {
      if (session === state.sessionId && state.isPlaying) {
        status.removeAttribute("data-count");
        status.textContent = "Loading…";
      }
    }, 300);
    try {
      if (!state.statusInfo) await state.engineCheck;
      if (session !== state.sessionId || !state.isPlaying) return;
      if (!state.statusInfo?.available) {
        offerBrowser("Recordings are unavailable here.");
        return;
      }
      state.abortCtrl = new AbortController();
      const url = await fetchAudioForItem(item, state.abortCtrl.signal);
      if (session !== state.sessionId || !state.isPlaying) return;
      if (url === "empty") return advance(item);

      audio.onended = () => {
        if (session === state.sessionId && state.isPlaying) advance(item);
      };
      audio.onerror = () => {
        if (session !== state.sessionId || !audio.hasAttribute("src")) return;
        resetPlayback();
        offerBrowser("This recording could not play.");
      };
      audio.src = url;
      audio.playbackRate = state.prefs.speed;
      await audio.play();
      if (session !== state.sessionId || !state.isPlaying) return;
      syncUi("");
      prefetchAround(idx);
    } catch (err) {
      if (session !== state.sessionId || !state.isPlaying) return;
      resetPlayback();
      const msg = err?.code === "CAP_REACHED" ? "Today’s recording limit has been reached."
        : err?.code === "CLIP_MISSING" ? "This recording isn’t ready yet."
        : "Couldn’t load the recording. Press play to retry.";
      offerBrowser(msg);
    } finally {
      clearTimeout(loading);
    }
  }

  function findStartIndexForVisiblePage() {
    state.queue = collectQueue();
    if (!state.queue.length) return -1;
    if (state.notebook && typeof state.notebook.getCurrentPageElements === "function") {
      const visibleLeaves = state.notebook.getCurrentPageElements();
      const idx = state.queue.findIndex((q) => visibleLeaves.some((leaf) => leaf.contains(q.el)));
      if (idx >= 0) return idx;
    }
    const idxVis = state.queue.findIndex((q) => {
      const r = q.el.getBoundingClientRect();
      return r.height && r.bottom > 64 && r.top < window.innerHeight - bar.offsetHeight;
    });
    return idxVis >= 0 ? idxVis : 0;
  }

  function stop() {
    resetPlayback();
    state.isOpen = false;
    state.currentIndex = -1;
    setOptions(false);
    setMini(false);
    syncUi();
  }

  function togglePlayPause() {
    if (!state.isOpen) return playIndex(findStartIndexForVisiblePage());
    if (state.isPlaying) {
      state.isPlaying = false;
      if (state.utterance) {
        state.pausedSpeech = true;
        window.speechSynthesis.pause();
      } else if (audio.hasAttribute("src")) {
        audio.pause();
      } else {
        resetPlayback();
      }
      syncUi("Paused");
      return;
    }
    if (state.pausedSpeech) {
      state.isPlaying = true;
      state.pausedSpeech = false;
      window.speechSynthesis.resume();
      syncUi("");
      return;
    }
    if (audio.hasAttribute("src") && !audio.ended) {
      const session = state.sessionId;
      state.isPlaying = true;
      audio.play().catch(() => {
        if (state.sessionId === session && state.isPlaying) {
          resetPlayback();
          offerBrowser("Couldn’t resume the recording.");
        }
      });
      syncUi("");
      return;
    }
    if (!state.statusInfo?.available && !state.useBrowserFallback) {
      state.statusInfo = null;
      state.engineCheck = checkLocalTts();
    }
    playIndex(state.finished ? 0 : state.currentIndex);
  }

  function startFromElement(container) {
    state.queue = collectQueue();
    const idx = state.queue.findIndex(item => container.contains(item.el));
    if (idx >= 0) playIndex(idx);
  }

  function injectCardPlayButtons(paper) {
    const targets = paper.querySelectorAll(".gp-prob-meta, .gp-sec-head, .gp-dc-head, .gp-concept-head");
    for (const head of targets) {
      const container = head.closest(".gp-prob-card, .gp-sec, .gp-dc-card, .gp-concept");
      if (!container?.querySelector("[data-tts-raw]") || head.querySelector(".tts-card-play")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tts-card-play";
      button.append(listen.querySelector("svg").cloneNode(true));
      setAction(button, "Listen from here", "volume");
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        state.trigger = button;
        if (button.classList.contains("is-active")) togglePlayPause();
        else startFromElement(container);
      });
      head.append(button);
    }
  }

  function changeSource(resume = state.isPlaying) {
    const previous = state.queue[state.currentIndex]?.el;
    resetPlayback();
    state.queue = collectQueue();
    const next = state.queue.findIndex(q => q.el === previous ||
      (previous?.compareDocumentPosition(q.el) & Node.DOCUMENT_POSITION_FOLLOWING));
    state.currentIndex = next >= 0 ? next : state.queue.length - 1;
    if (resume) playIndex(state.currentIndex);
    else syncUi("Paused");
  }

  function selectVoice(value, resume) {
    state.useBrowserFallback = value === "browser";
    if (!state.useBrowserFallback) {
      state.prefs.voice = value;
      savePrefs(state.prefs);
    }
    changeSource(resume);
  }

  function bindControls() {
    new ResizeObserver(measureBar).observe(bar);
    listen.addEventListener("click", () => {
      state.trigger = listen;
      togglePlayPause();
    });
    play.addEventListener("click", togglePlayPause);
    byId("tts-prev").addEventListener("click", () => playIndex(state.currentIndex - 1));
    byId("tts-next").addEventListener("click", () => playIndex(state.currentIndex + 1));
    byId("tts-close").addEventListener("click", () => {
      stop();
      (state.trigger?.getClientRects().length ? state.trigger : listen).focus({ preventScroll: true });
    });
    byId("tts-fold").addEventListener("click", () => setMini(!bar.classList.contains("is-mini")));
    track.addEventListener("click", () => showPassage(state.queue[state.currentIndex]?.el, true));

    for (const name of ["loadedmetadata", "timeupdate", "durationchange"]) {
      audio.addEventListener(name, updateTimeline);
    }
    seek.addEventListener("input", () => {
      if (state.useBrowserFallback) {
        byId("tts-elapsed").textContent = seek.value;
        seek.style.setProperty("--played", (seek.value - 1) / (seek.max - 1) * 100 + "%");
      } else if (Number.isFinite(audio.duration)) {
        audio.currentTime = seek.valueAsNumber;
        updateTimeline();
      }
    });
    seek.addEventListener("change", () => {
      if (state.useBrowserFallback) playIndex(seek.valueAsNumber - 1);
    });

    for (const rate of SPEEDS) speed.add(new Option(rate + "×", rate));
    speed.addEventListener("change", () => {
      state.prefs.speed = Number(speed.value);
      savePrefs(state.prefs);
      audio.playbackRate = state.prefs.speed;
      if (state.utterance) changeSource();
      else syncUi();
    });
    settings.addEventListener("click", () => setOptions(options.hidden));
    byId("tts-settings-close").addEventListener("click", () => {
      setOptions(false);
      settings.focus();
    });
    function closeIfOutside(e) {
      if (!options.hidden && !options.contains(e.target) && !settings.contains(e.target)) setOptions(false);
    }
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", e => {
      if (!options.hidden && e.key === "Escape") {
        setOptions(false);
        settings.focus();
      }
    });
    skipEq.addEventListener("change", () => {
      state.prefs.mathMode = skipEq.checked ? "skip" : "spoken";
      savePrefs(state.prefs);
      changeSource();
    });
    voice.querySelector('[value="browser"]').disabled = !canSpeak;
    voice.addEventListener("change", () => selectVoice(voice.value, !fallback.hidden || state.isPlaying));
    for (const [input, key] of [[autoTurn, "autoTurn"], [pauseAnswer, "pauseAnswer"]]) {
      input.addEventListener("change", () => {
        state.prefs[key] = input.checked;
        savePrefs(state.prefs);
        if (input === autoTurn && input.checked) showPassage(state.activeEl);
      });
    }
    byId("tts-use-browser").addEventListener("click", () => {
      selectVoice("browser", true);
      play.focus({ preventScroll: true });
    });
  }

  bindControls();

  window.REEGuideTTS = {
    onGuideRendered(guide, paper, opts = {}) {
      stop();
      clearBlobCache();
      state.guide = guide;
      state.paper = paper;
      state.notebook = opts.notebook || null;
      state.hideSolutions = Boolean(opts.hideSolutions);
      state.mode = opts.mode || "problem";
      state.queue = collectQueue();
      if (paper) injectCardPlayButtons(paper);
      state.engineCheck = checkLocalTts();
      syncUi();
    },
    stop,
    onManualPageChange(targetEl) {
      if (state.isAutoTurning || !state.isOpen) return;
      resetPlayback();
      state.queue = collectQueue();
      let idx = targetEl ? state.queue.findIndex(q => targetEl.contains(q.el)) : -1;
      if (idx < 0) idx = findStartIndexForVisiblePage();
      state.currentIndex = idx;
      syncUi("Paused");
    },
    getState() {
      return {
        isOpen: state.isOpen,
        isPlaying: state.isPlaying,
        audioPaused: state.audio.paused,
        currentIndex: state.currentIndex,
        queueLength: state.queue.length,
        prefs: { ...state.prefs },
        statusInfo: state.statusInfo,
      };
    },
  };
})();
