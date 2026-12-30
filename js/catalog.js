// Filterable lists for the courses and job portals pages.
(function () {
  "use strict";
  const { icon, el, externalLink } = window.Site;

  const AREA_STYLE = {
    "Programación": ["code", ""],
    "Datos": ["data", "tone-magenta"],
    "Redes y soporte": ["network", "tone-green"],
    "Ciberseguridad": ["shield", "tone-ink"],
    "Nube": ["cloud", "tone-yellow"],
    "Inteligencia artificial": ["spark", "tone-magenta"],
    "Habilidades blandas": ["chat", "tone-green"],
    "Idiomas": ["globe", ""],
    "Público": ["building", "tone-green"],
    "General": ["briefcase", ""],
    "Especializado en TI": ["code", "tone-magenta"]
  };

  function cardShell(category, title) {
    const [iconName, tone] = AREA_STYLE[category];
    const card = el("li", { class: "card " + tone });
    const plate = el("div", { class: "card-plate" });
    plate.append(el("span", {}, category));
    plate.insertAdjacentHTML("beforeend", icon(iconName));
    const body = el("div", { class: "card-body" });
    body.append(el("h3", {}, title));
    const action = el("div", { class: "card-action" });
    card.append(plate, body, action);
    return { card, body, action };
  }

  function courseCard(course) {
    const { card, body, action } = cardShell(course.area, course.title);
    body.append(el("p", {}, course.summary));
    const facts = el("dl", { class: "facts" });
    [["Ofrece", course.provider], ["Duración", course.duration], ["Idioma", course.language], ["Certificado gratis", course.certificateText]].forEach(([term, value]) => {
      const row = el("div");
      row.append(el("dt", {}, term), el("dd", {}, value));
      facts.append(row);
    });
    body.append(facts);
    action.append(externalLink(course.url, "Ir al curso", "btn"));
    return card;
  }

  function portalCard(portal) {
    const { card, body, action } = cardShell(portal.type, portal.name);
    body.append(el("p", {}, portal.summary));
    const tip = el("p", { class: "small" });
    tip.append(el("strong", {}, "Consejo: "), portal.tip);
    const tags = el("ul", { class: "tags" });
    portal.tags.forEach((tag) => tags.append(el("li", {}, tag)));
    body.append(tip, tags);
    action.append(externalLink(portal.url, "Ver ofertas", "btn"));
    return card;
  }

  const fitsDuration = (course, value) => {
    if (!value) return true;
    if (course.hours === null) return value === "flex";
    if (value === "short") return course.hours <= 8;
    if (value === "long") return course.hours > 8;
    return false;
  };

  const MODES = {
    courses: {
      items: window.COURSES, group: "area", render: courseCard, noun: ["curso", "cursos"],
      matches: (item, f) => (!f.language || item.language === f.language) &&
        (!f.certificate || String(item.certificate) === f.certificate) && fitsDuration(item, f.duration)
    },
    portals: {
      items: window.PORTALS, group: "type", render: portalCard, noun: ["portal", "portales"],
      matches: (item, f) => !f.tag || item.tags.includes(f.tag)
    }
  };

  const root = document.querySelector("[data-catalog]");
  const mode = MODES[root.dataset.catalog];
  const list = root.querySelector(".cards");
  const count = root.querySelector("[data-count]");
  const empty = root.querySelector(".empty");
  const chips = [...root.querySelectorAll(".chip")];
  const selects = [...root.querySelectorAll("select")];
  let group = "";

  function update() {
    const filters = Object.fromEntries(selects.map((select) => [select.name, select.value]));
    const visible = mode.items.filter((item) => (!group || item[mode.group] === group) && mode.matches(item, filters));
    list.replaceChildren(...visible.map(mode.render));
    count.textContent = "Mostrando " + visible.length + " de " + mode.items.length + " " + mode.noun[mode.items.length === 1 ? 0 : 1];
    empty.hidden = visible.length > 0;
    chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.value === group)));
  }

  chips.forEach((chip) => chip.addEventListener("click", () => { group = chip.value; update(); }));
  selects.forEach((select) => select.addEventListener("change", update));
  root.querySelector("[data-reset]").addEventListener("click", () => {
    group = "";
    selects.forEach((select) => { select.value = ""; });
    update();
    chips[0].focus();
  });
  update();
})();
