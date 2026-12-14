/* Each study block has one home in the notebook. Moving the original nodes
   keeps open notes, equations and event listeners intact across page turns. */
(() => {
  function collectPages(paper, code) {
    const pages = [];
    const sections = Array.from(paper.querySelectorAll(".gp-sec"));
    sections.forEach((section, sectionIndex) => {
      const first = pages.length;
      const title = section.querySelector(".gp-h2");
      const blocks = section.querySelectorAll(":scope > .gp-sec-blocks > *");
      const items = [];
      for (const block of blocks) {
        const group = block.querySelector(":scope > .gp-fcards, :scope > .gp-dc-grid");
        items.push(block);
        // The introduction belongs with the first formula or glossary term.
        if (group) items.push(...Array.from(group.children).slice(1));
      }
      if (!items.length) items.push(section);

      for (const item of items) {
        const index = pages.length;
        const leaf = document.createElement("div");
        leaf.className = "book-page";
        leaf.hidden = true;
        const running = document.createElement("div");
        running.className = "page-running";
        const label = document.createElement("span");
        label.textContent = code;
        const number = document.createElement("span");
        number.className = "page-folio";
        number.textContent = String(index + 1);
        running.append(label);
        if (index !== first) {
          const back = document.createElement("button");
          back.type = "button";
          back.className = "section-return";
          back.textContent = `Section ${sectionIndex + 1}`;
          back.title = title.textContent;
          back.setAttribute("aria-label", `Return to ${title.textContent}`);
          back.dataset.first = first;
          running.append(back);
        }
        running.append(number);
        leaf.append(running, index === first ? section : item);
        const topic = item.querySelector(".gp-prob-topic, .gp-formula-label, .gp-dc-term, .gp-h3, .gp-alert-title");
        pages.push({ section, leaf, title: (topic || title).textContent });
      }
    });
    return pages;
  }

  window.createGuideNotebook = function (paper, { start, allowSpread, code, onChange, reducedMotion }) {
    const pages = collectPages(paper, code);
    if (!pages.length) return null;
    const book = paper.closest(".guide-book");
    const nav = book.querySelector(".guide-pages");
    const previous = document.getElementById("guide-prev");
    const next = document.getElementById("guide-next");
    const contents = document.getElementById("guide-contents");
    const status = document.getElementById("guide-page-status");
    const picker = document.getElementById("guide-page-select");
    const outline = document.querySelector(".guide-toc");
    const head = paper.querySelector(".gp-head");
    const footer = paper.querySelector(".gp-foot");
    const overview = head.querySelector(".gp-overview");
    const intro = head.querySelector(".gp-intro");
    const events = new AbortController();
    const { signal } = events;
    const wide = window.matchMedia("(min-width: 70rem)");
    const cover = document.createElement("div");
    const end = document.createElement("div");
    cover.className = "book-page book-cover";
    end.className = "book-page book-end";
    cover.hidden = end.hidden = true;
    let spread = false;
    let current = start;
    let visible = [];
    let animations = [];
    let copies = [];

    book.classList.add("is-notebook");
    nav.hidden = false;
    paper.replaceChildren(cover, ...pages.map(page => page.leaf), end);
    picker.replaceChildren();
    pages.forEach((page, i) => picker.add(new Option(`${i + 1}. ${page.title}`, String(i))));
    const firstPage = section => pages.findIndex(page => page.section === section);
    for (const button of document.querySelectorAll(".guide-toc-btn")) {
      button.dataset.page = firstPage(document.getElementById(button.dataset.target)) + 1;
    }

    function stopTurn() {
      for (const animation of animations) {
        animation.effect.target.classList.remove("turn-in", "turn-out");
        animation.cancel();
      }
      for (const copy of copies) copy.remove();
      animations = [];
      copies = [];
    }

    function copyLeaf(leaf) {
      const copy = leaf.cloneNode(true);
      copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
      copy.inert = true;
      copy.setAttribute("aria-hidden", "true");
      copy.classList.add("turning-leaf");
      paper.append(copy);
      return copy;
    }

    function flip(forward) {
      // The old right page and new left page are opposite sides of one sheet.
      // Rotate both around the binding. Backface visibility swaps them halfway.
      const outgoing = copies[spread && forward ? 1 : 0];
      const incoming = visible[spread && !forward ? 1 : 0];
      const angle = forward ? -180 : 180;
      const rotate = (leaf, from, to) => {
        const frames = [from, to].map(deg => ({ transform: `perspective(3000px) rotateY(${deg}deg)` }));
        const animation = leaf.animate(frames, {
          duration: spread ? 490 : 340,
          easing: "cubic-bezier(.35,.08,.28,1)"
        });
        animations.push(animation);
      };
      if (spread) {
        rotate(outgoing, 0, angle);
        rotate(incoming, -angle, 0);
      } else if (forward) {
        rotate(outgoing, 0, -90);
      } else {
        rotate(incoming, -90, 0);
      }
      incoming.classList.toggle("turn-in", spread || !forward);
      outgoing.classList.toggle("turn-out", spread || forward);
      const last = animations.at(-1);
      last.onfinish = () => {
        if (animations.includes(last)) stopTurn();
      };
    }

    // Index zero is the first right-hand page. The inside cover faces it.
    function firstIndex(index) {
      return spread && index % 2 === 0 ? index - 1 : index;
    }

    function go(index, refresh = false) {
      const page = pages[index];
      if (!page) return;
      stopTurn();
      const first = firstIndex(index);
      const last = Math.min(first + Number(spread), pages.length - 1);
      const changed = first !== firstIndex(current);
      if (!refresh) {
        const visibleTop = document.querySelector(".topbar").offsetHeight + document.getElementById("guide-toc-mobile").offsetHeight;
        if (book.getBoundingClientRect().top < visibleTop) {
          book.scrollIntoView({ block: "start", behavior: "instant" });
        }
        if (changed && !reducedMotion.matches && paper.animate) copies = visible.map(copyLeaf);
      }
      for (const leaf of visible) leaf.hidden = true;
      visible = spread
        ? [pages[first]?.leaf || cover, pages[first + 1]?.leaf || end]
        : [page.leaf];
      visible.forEach((leaf, side) => {
        leaf.classList.toggle("left-page", spread && side === 0);
        leaf.classList.toggle("right-page", spread && side === 1);
        leaf.hidden = false;
      });
      previous.disabled = first <= 0;
      next.disabled = last === pages.length - 1;
      picker.value = String(index);
      status.textContent = first >= 0 && first !== last
        ? `Pages ${first + 1}–${last + 1} of ${pages.length}`
        : `Page ${index + 1} of ${pages.length}`;
      if (copies.length) flip(index > current);
      current = index;
      onChange(index, page.section, refresh);
    }

    function layout() {
      spread = allowSpread && wide.matches;
      book.classList.toggle("is-spread", spread);
      contents.hidden = !spread;
      if (spread) {
        cover.append(head, outline);
        if (overview) head.insertBefore(intro, overview);
      } else {
        book.before(outline);
        pages[0].leaf.prepend(head);
        if (overview) overview.querySelector("summary").after(intro);
      }
      const endsOnLeft = spread && pages.length % 2 === 0;
      (endsOnLeft ? end : pages.at(-1).leaf).append(footer);
      go(Math.min(current, pages.length - 1), true);
    }

    function move(direction) {
      const step = spread ? 2 : 1;
      go(Math.max(0, firstIndex(current) + direction * step));
    }

    previous.addEventListener("click", () => move(-1), { signal });
    next.addEventListener("click", () => move(1), { signal });
    contents.addEventListener("click", () => go(0), { signal });
    picker.addEventListener("change", () => go(Number(picker.value)), { signal });
    paper.addEventListener("click", event => {
      const back = event.target.closest(".section-return");
      if (back) {
        const index = Number(back.dataset.first);
        go(index);
        pages[index].section.focus({ preventScroll: true });
      }
    }, { signal });
    if (allowSpread) wide.addEventListener("change", layout, { signal });

    // Let code, wide equations and tables keep their native horizontal scrolling.
    function canTurn(target) {
      if (target.closest("input, select, textarea, [contenteditable], dialog, .guide-toc-mobile[open]")) return false;
      for (let node = target; node && node !== book; node = node.parentElement) {
        if (node.scrollWidth > node.clientWidth && getComputedStyle(node).overflowX === "auto") return false;
      }
      return true;
    }
    document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (document.querySelector("dialog[open]") || !canTurn(event.target)) return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }, { signal });

    let touch = null;
    paper.addEventListener("touchstart", event => {
      touch = event.touches.length === 1 && canTurn(event.target) ? event.touches[0] : null;
    }, { passive: true, signal });
    paper.addEventListener("touchend", event => {
      if (!touch || !window.getSelection().isCollapsed) return;
      const dx = event.changedTouches[0].clientX - touch.clientX;
      const dy = event.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > Math.max(60, Math.abs(dy) * 2)) move(dx < 0 ? 1 : -1);
    }, { passive: true, signal });

    layout();
    return {
      goToSection(section) { go(firstPage(section)); },
      goToElement(el) {
        if (!el) return;
        const idx = pages.findIndex((p) => p.leaf.contains(el));
        if (idx >= 0 && !visible.includes(pages[idx].leaf)) go(idx);
      },
      getCurrentPageElements() {
        return visible.slice();
      },
      destroy() {
        events.abort();
        stopTurn();
        book.before(outline);
        book.classList.remove("is-notebook", "is-spread");
        nav.hidden = true;
      }
    };
  };
})();
