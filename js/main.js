// Shared helpers: icons, menu, safe storage and the fitted route board.
(function () {
  "use strict";

  const ICONS = {
    file: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v6h5M9 13h7M9 17h7"/>',
    route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h7a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h7"/>',
    chat: '<path d="M3 4h18v13H10l-5 4v-4H3z"/><path d="M8 9h8M8 13h5"/>',
    book: '<path d="M12 6c-3-2-6-2-9-2v14c3 0 6 0 9 2 3-2 6-2 9-2V4c-3 0-6 0-9 2zM12 6v14"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m4 12 5 6L20 6"/>',
    pending: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
    data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.300 8-3V5M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
    network: '<rect x="9" y="2" width="6" height="5"/><rect x="2" y="17" width="6" height="5"/><rect x="16" y="17" width="6" height="5"/><path d="M12 7v5M5 17v-5h14v5"/>',
    shield: '<path d="M12 2 4 5v7c0 5 3.500 8 8 10 4.500-2 8-5 8-10V5z"/><path d="m8.500 12 2.500 3 4.500-6"/>',
    cloud: '<path d="M7 19a5 5 0 0 1-.500-10A6 6 0 0 1 18 10a4.500 4.500 0 0 1-.500 9z"/>',
    spark: '<path d="M10 3l2.200 5.800L18 11l-5.800 2.200L10 19l-2.200-5.800L2 11l5.800-2.200zM19 15v6M16 18h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z"/>',
    building: '<path d="M4 21V9l8-6 8 6v12zM9 21v-6h6v6"/>',
    briefcase: '<rect x="2" y="7" width="20" height="13" rx="1"/><path d="M8 7V4h8v3M2 13h20"/>',
    video: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    audio: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    download: '<path d="M12 3v12M6 10l6 6 6-6M4 21h16"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }

  // Creates an element with plain text, so visitor data is never parsed as HTML.
  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function externalLink(url, text, className) {
    const link = el("a", { href: url, target: "_blank", rel: "noopener noreferrer", class: className || "" }, text);
    link.append(el("span", { class: "sr-only" }, " (se abre en otra pestaña)"));
    return link;
  }

  // localStorage can be blocked by the browser; the page must keep working.
  const store = {
    read(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (error) { /* nothing to erase */ }
    }
  };

  window.Site = { icon, el, externalLink, store };

  document.documentElement.classList.replace("no-js", "js");
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.insertAdjacentHTML("afterbegin", icon(node.dataset.icon));
  });

  const button = document.querySelector(".menu-button");
  const nav = document.querySelector(".site-nav");
  if (button && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        button.focus();
      }
    });
  }

  // Stretches each destination to fill its plate, like a painted route board.
  const board = document.querySelector(".route-board");
  if (board) {
    const fit = () => board.querySelectorAll(".plate").forEach((plate) => {
      const text = plate.firstElementChild;
      const style = getComputedStyle(plate);
      const room = plate.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      let low = 62;
      let high = 125;
      text.style.transform = "";
      for (let i = 0; i < 7; i += 1) {
        const middle = (low + high) / 2;
        text.style.fontStretch = middle + "%";
        if (text.offsetWidth > room) high = middle; else low = middle;
      }
      text.style.fontStretch = low + "%";
      text.style.transform = "scaleX(" + Math.min(1.35, room / text.offsetWidth) + ")";
    });
    fit();
    if (document.fonts) document.fonts.ready.then(fit);
    let lastWidth = board.clientWidth;
    new ResizeObserver(() => {
      if (board.clientWidth !== lastWidth) {
        lastWidth = board.clientWidth;
        fit();
      }
    }).observe(board);
  }
})();
