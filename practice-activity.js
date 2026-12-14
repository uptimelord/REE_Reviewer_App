// Local calendar days, including when the UTC date differs or the clocks change.
window.REEActivity = (() => {
  "use strict";

  function dayKey(date) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")].join("-");
  }

  function offset(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 12);
  }

  // One [timestamp, first result] per question per day. Null means the original
  // answer order is unavailable, so we can count activity but not first tries.
  function record(days, id, result, when) {
    const key = dayKey(when);
    const answers = days[key] ??= Object.create(null);
    if (!Object.hasOwn(answers, id)) answers[id] = [when.getTime(), result];
  }

  function restore(progress, now = new Date()) {
    const days = Object.create(null);
    const oldest = dayKey(offset(now, -370));
    if (progress.activity && typeof progress.activity === "object") {
      for (const [day, entries] of Object.entries(progress.activity)) {
        if (day < oldest || !/^\d{4}-\d\d-\d\d$/.test(day) || !entries) continue;
        const answers = Object.create(null);
        for (const [id, pair] of Object.entries(entries)) {
          if (!Array.isArray(pair) || !Number.isSafeInteger(pair[0]) || ![0, 1, null].includes(pair[1])) continue;
          answers[id] = [pair[0], pair[1]];
        }
        if (Object.keys(answers).length) days[day] = answers;
      }
      return days;
    }

    // Older backups only have completed sessions and the latest attempt.
    function recover(id, choice, date) {
      if (!id || choice == null || !date) return;
      const when = new Date(date);
      if (Number.isFinite(when.getTime()) && dayKey(when) >= oldest) record(days, id, null, when);
    }
    for (const session of progress.sessions || []) {
      if (!Array.isArray(session?.items)) continue;
      for (const item of session.items) recover(item?.id, item?.choice, session.date);
    }
    for (const [id, rec] of Object.entries(progress.questions || {})) {
      if (rec?.attempts > 0) recover(id, rec.lastChoice, rec.lastSeen);
    }
    return days;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const compact = matchMedia("(max-width: 610px)");
  const medium = matchMedia("(max-width: 940px)");
  const monthName = new Intl.DateTimeFormat("en-US", { month: "short" });
  const dateName = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });

  function build(days, selectedDay, today = new Date()) {
    const section = el("section", "home-section practice-activity");
    section.setAttribute("aria-labelledby", "activity-title");
    const heading = el("div", "home-section-head");
    const title = el("h2", "", "Practice activity");
    title.id = "activity-title";
    let active = 0;
    for (let i = 0; i < 7; i++) {
      if (days[dayKey(offset(today, -i))]) active++;
    }
    heading.append(title, el("span", "home-note", active + " of the last 7 days"));
    const panel = el("div", "activity-panel");
    const grid = el("div", "activity-grid");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Questions answered by day. Use arrow keys to select a date.");
    const footer = el("div", "activity-footer");
    const readout = el("div", "activity-readout");
    readout.setAttribute("aria-live", "polite");
    const scale = el("span", "activity-scale", "Less");
    for (const range of ["0", "1–9", "10–24", "25–39", "40+"]) {
      const swatch = el("i", "");
      swatch.dataset.heat = scale.childElementCount;
      swatch.title = range + " questions";
      scale.append(swatch);
    }
    scale.append("More");
    footer.append(readout, scale);
    panel.append(grid, footer);
    section.append(heading, panel);

    const weeks = compact.matches ? 13 : medium.matches ? 26 : 53;
    grid.style.setProperty("--weeks", weeks);
    const last = 7 * (weeks - 1) + (today.getDay() + 6) % 7;
    const dates = [];
    function label(text, column, row) {
      const node = el("span", row === 1 ? "activity-month" : "", text);
      node.style.gridArea = row + " / " + column;
      node.setAttribute("aria-hidden", "true");
      grid.append(node);
    }
    label("Mon", 1, 2);
    label("Wed", 1, 4);
    label("Fri", 1, 6);
    let selected;
    function describe(index) {
      const { name, note } = dates[index];
      readout.replaceChildren(el("strong", "", name), " " + note);
    }
    function select(index) {
      if (!dates[index]) return;
      if (selected != null) {
        dates[selected].button.tabIndex = -1;
        dates[selected].button.setAttribute("aria-pressed", "false");
      }
      selected = index;
      dates[index].button.tabIndex = 0;
      dates[index].button.setAttribute("aria-pressed", "true");
      describe(index);
    }

    for (let i = 0; i <= last; i++) {
      const date = offset(today, i - last);
      const key = dayKey(date);
      const column = 2 + Math.floor(i / 7);
      const row = 2 + i % 7;
      if (row === 2 && column <= weeks &&
          (date.getDate() <= 7 || (i === 0 && date.getMonth() === offset(date, 14).getMonth()))) {
        label(monthName.format(date), column, 1);
      }
      const entries = Object.values(days[key] || {});
      const count = entries.length;
      const correct = entries.filter(([, result]) => result === 1).length;
      const partial = entries.some(([, result]) => result === null);
      const name = dateName.format(date);
      const note = !count ? "No practice recorded" :
        count + (count === 1 ? " question" : " questions") +
        (partial ? " · Partial history" : " · " + correct + " correct on the first try");
      const button = el("button", "activity-day");
      button.type = "button";
      button.tabIndex = -1;
      button.dataset.day = key;
      if (i === last) button.setAttribute("aria-current", "date");
      button.dataset.heat = count >= 40 ? 4 : count >= 25 ? 3 : count >= 10 ? 2 : count ? 1 : 0;
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", name + ", " + date.getFullYear() + " · " + note);
      button.style.gridArea = row + " / " + column;
      button.addEventListener("click", () => select(i));
      button.addEventListener("pointerenter", () => describe(i));
      button.addEventListener("pointerleave", () => describe(selected));
      dates.push({ button, name, note });
      grid.append(button);
    }
    grid.addEventListener("keydown", e => {
      const jump = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
      if (!jump) return;
      e.preventDefault();
      select(selected + jump);
      dates[selected].button.focus();
    });
    const initial = dates.findIndex(d => d.button.dataset.day === selectedDay);
    select(initial < 0 ? last : initial);
    return section;
  }

  // The worker caps each sync request at 1.5 MB. After the initial sync, send
  // missing offline entries in bounded batches instead of uploading a year
  // of answered questions on every change.
  function* pendingBatches(local, remote) {
    let batch = {};
    let size = 0;
    for (const [day, answers] of Object.entries(local)) {
      const pending = Object.create(null);
      for (const [id, pair] of Object.entries(answers)) {
        const known = remote[day]?.[id];
        if (!known || pair[0] < known[0]) pending[id] = pair;
      }
      if (!Object.keys(pending).length) continue;
      const bytes = new TextEncoder().encode(JSON.stringify(pending)).length + 16;
      if (size && size + bytes > 1000000) {
        yield batch;
        batch = {};
        size = 0;
      }
      batch[day] = pending;
      size += bytes;
    }
    if (size) yield batch;
  }

  function watchSize(getDays) {
    function redraw() {
      const section = document.querySelector(".practice-activity");
      if (!section) return;
      const selected = section.querySelector('[aria-pressed="true"]')?.dataset.day;
      section.replaceWith(build(getDays(), selected));
    }
    compact.addEventListener("change", redraw);
    medium.addEventListener("change", redraw);
  }

  return { record, restore, build, watchSize, dayKey, pendingBatches };
})();
