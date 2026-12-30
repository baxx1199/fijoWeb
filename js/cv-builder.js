// CV builder: form, live preview, browser storage and print to PDF.
(function () {
  "use strict";
  const { icon, el, store } = window.Site;
  const KEY = "fijoweb.cv";

  const PERSONAL = ["name", "role", "city", "phone", "email", "linkedin", "portfolio"];
  const LONG = ["profile", "skills", "languages"];

  // Repeatable sections. Each field: [key, label, type, hint, spans two columns]
  const SECTIONS = {
    projects: {
      title: "Proyecto", add: "Agregar proyecto",
      fields: [
        ["title", "Nombre del proyecto", "text", "Sirven trabajos de clase, personales o voluntarios."],
        ["meta", "Tecnologías", "text", "Ejemplo: HTML, CSS, Python"],
        ["link", "Enlace", "url", "Repositorio o página, si existe.", true],
        ["details", "Qué hiciste y qué lograste", "textarea", "Una idea por línea. Empieza con un verbo: creé, organicé, automaticé.", true]
      ]
    },
    experience: {
      title: "Experiencia", add: "Agregar experiencia",
      fields: [
        ["title", "Cargo", "text", ""],
        ["place", "Empresa u organización", "text", ""],
        ["dates", "Fechas", "text", "Ejemplo: ene. 2025 – jun. 2026", true],
        ["details", "Funciones y logros", "textarea", "Una idea por línea. Destaca lo útil para TI: atención a usuarios, orden, trabajo en equipo.", true]
      ]
    },
    education: {
      title: "Estudio", add: "Agregar estudio",
      fields: [
        ["title", "Programa o título", "text", ""],
        ["place", "Institución", "text", ""],
        ["dates", "Fechas o estado", "text", "Ejemplo: 2024 – en curso", true]
      ]
    },
    courses: {
      title: "Curso", add: "Agregar curso",
      fields: [
        ["title", "Nombre del curso", "text", ""],
        ["place", "Institución o plataforma", "text", ""],
        ["dates", "Año", "text", "Escribe solo cursos terminados o en curso.", true]
      ]
    }
  };

  // Fictional person, used only to show how a finished CV looks.
  const EXAMPLE = {
    name: "Alex Ejemplo Pérez", role: "Auxiliar de soporte técnico", city: "Bogotá, Colombia",
    phone: "300 000 0000", email: "alex@ejemplo.com", linkedin: "", portfolio: "https://ejemplo.com/alex",
    profile: "Estudiante de tercer semestre de Ingeniería de Sistemas. Diagnostico fallas de hardware y red, y explico soluciones con palabras sencillas. Busco mi primer empleo en una mesa de ayuda.",
    skills: "Windows, Linux básico, Redes TCP/IP, Mantenimiento de equipos, Excel, Git",
    languages: "Español nativo, Inglés A2",
    projects: [{ title: "Inventario de equipos del laboratorio", meta: "Excel, formularios", link: "", details: "Registré 40 equipos con su estado y ubicación.\nCreé una guía de una página para reportar fallas." }],
    experience: [{ title: "Asesor de ventas", place: "Papelería de barrio", dates: "ene. 2025 – dic. 2025", details: "Atendí clientes y resolví dudas a diario.\nApoyé el mantenimiento de los computadores del local." }],
    education: [{ title: "Ingeniería de Sistemas", place: "Institución de ejemplo", dates: "2025 – en curso" }],
    courses: [{ title: "Conceptos básicos de redes", place: "Cisco Networking Academy", dates: "2026" }]
  };

  const blank = () => ({ projects: [{}], experience: [], education: [{}], courses: [] });
  const text = (value) => (typeof value === "string" ? value.trim() : "");

  // Stored data may come from an older version, so only keep known shapes.
  function normalize(raw) {
    const clean = blank();
    if (!raw || typeof raw !== "object") return clean;
    [...PERSONAL, ...LONG].forEach((key) => { if (typeof raw[key] === "string") clean[key] = raw[key]; });
    Object.keys(SECTIONS).forEach((key) => {
      if (Array.isArray(raw[key])) clean[key] = raw[key].filter((entry) => entry && typeof entry === "object");
    });
    return clean;
  }

  let data = normalize(store.read(KEY, null));

  const form = document.getElementById("cv-form");
  const paper = document.getElementById("cv-paper");
  const status = document.getElementById("cv-status");
  const checklist = document.getElementById("cv-check");

  function save() {
    const ok = store.write(KEY, data);
    status.textContent = ok ? "Guardado en este navegador." : "Tu navegador no permite guardar. Descarga el PDF antes de salir.";
  }

  function changed() {
    save();
    renderPaper();
    renderChecklist();
  }

  function renderEntries(sectionKey, focusIndex) {
    const section = SECTIONS[sectionKey];
    const box = form.querySelector('[data-entries="' + sectionKey + '"]');
    const nodes = data[sectionKey].map((entry, index) => {
      const wrapper = el("div", { class: "entry", role: "group", "aria-label": section.title + " " + (index + 1) });
      const head = el("div", { class: "entry-head" });
      const remove = el("button", { type: "button", class: "btn btn-danger btn-small" }, "Quitar");
      remove.append(el("span", { class: "sr-only" }, " " + section.title.toLowerCase() + " " + (index + 1)));
      remove.addEventListener("click", () => {
        data[sectionKey].splice(index, 1);
        renderEntries(sectionKey);
        changed();
        form.querySelector('[data-add="' + sectionKey + '"]').focus();
      });
      head.append(el("strong", {}, section.title + " " + (index + 1)), remove);
      const grid = el("div", { class: "field-grid" });
      section.fields.forEach(([key, label, type, hint, wide]) => {
        const id = sectionKey + "-" + index + "-" + key;
        const field = el("div", { class: "field" + (wide ? " span-2" : "") });
        const input = type === "textarea" ? el("textarea", { id, rows: "3" }) : el("input", { id, type });
        input.value = entry[key] || "";
        input.addEventListener("input", () => { entry[key] = input.value; changed(); });
        field.append(el("label", { for: id }, label), input);
        if (hint) {
          field.append(el("span", { class: "hint", id: id + "-hint" }, hint));
          input.setAttribute("aria-describedby", id + "-hint");
        }
        grid.append(field);
      });
      wrapper.append(head, grid);
      return wrapper;
    });
    box.replaceChildren(...nodes);
    if (focusIndex !== undefined) nodes[focusIndex].querySelector("input").focus();
  }

  // Adds https:// when missing and rejects any other protocol.
  function safeUrl(value) {
    const raw = text(value);
    if (!raw) return null;
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : "https://" + raw);
      return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(value));
  const hasContent = (entry) => Object.values(entry).some((value) => text(value));

  function linkOrText(value) {
    const url = safeUrl(value);
    const label = text(value).replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
    return url ? el("a", { href: url }, label) : el("span", {}, text(value));
  }

  function addSection(title, nodes) {
    if (nodes.length) paper.append(el("h3", {}, title), ...nodes);
  }

  function entryNodes(entry) {
    const box = el("div", { class: "cv-entry" });
    const heading = [text(entry.title), text(entry.place)].filter(Boolean).join(", ");
    if (heading) box.append(el("h4", {}, heading));
    const meta = [text(entry.meta), text(entry.dates)].filter(Boolean).join(" | ");
    if (meta) box.append(el("p", {}, meta));
    if (text(entry.link)) {
      const line = el("p");
      line.append(linkOrText(entry.link));
      box.append(line);
    }
    const lines = text(entry.details).split("\n").map((line) => line.replace(/^[\s•*-]+/, "").trim()).filter(Boolean);
    if (lines.length) {
      const list = el("ul");
      lines.forEach((line) => list.append(el("li", {}, line)));
      box.append(list);
    }
    return box;
  }

  function renderPaper() {
    paper.replaceChildren();
    paper.append(el("h2", {}, text(data.name) || "Tu nombre"));
    if (text(data.role)) paper.append(el("p", { class: "cv-role" }, text(data.role)));
    const contact = el("p");
    const parts = ["city", "phone", "email"].filter((key) => text(data[key])).map((key) => el("span", {}, text(data[key])));
    ["linkedin", "portfolio"].forEach((key) => { if (text(data[key])) parts.push(linkOrText(data[key])); });
    parts.forEach((part, index) => contact.append(...(index ? [" | ", part] : [part])));
    if (parts.length) paper.append(contact);

    const filled = (key) => data[key].filter(hasContent).map(entryNodes);
    if (text(data.profile)) addSection("Perfil", [el("p", {}, text(data.profile))]);
    if (text(data.skills)) addSection("Habilidades técnicas", [el("p", {}, text(data.skills))]);
    addSection("Proyectos", filled("projects"));
    addSection("Experiencia", filled("experience"));
    addSection("Educación", filled("education"));
    addSection("Cursos y certificados", filled("courses"));
    if (text(data.languages)) addSection("Idiomas", [el("p", {}, text(data.languages))]);
    if (paper.children.length === 1) {
      paper.append(el("p", { class: "cv-empty" }, "Escribe en el formulario y aquí verás tu hoja de vida."));
    }
  }

  function renderChecklist() {
    const profile = text(data.profile);
    const checks = [
      [Boolean(text(data.name) && text(data.role)), "Nombre y cargo que buscas"],
      [validEmail(data.email) && Boolean(text(data.phone)), "Correo válido y teléfono"],
      [profile.length >= 80 && profile.length <= 500, "Perfil de 80 a 500 caracteres (llevas " + profile.length + ")"],
      [text(data.skills).split(",").filter((skill) => skill.trim()).length >= 4, "Al menos 4 habilidades técnicas, separadas por comas"],
      [[...data.projects, ...data.experience].some((entry) => text(entry.title) && text(entry.details)), "Un proyecto o experiencia con lo que lograste"],
      [data.education.some((entry) => text(entry.title)), "Tu formación"]
    ];
    checklist.replaceChildren(...checks.map(([ok, label]) => {
      const item = el("li", { class: ok ? "is-ok" : "is-pending" });
      item.innerHTML = icon(ok ? "check" : "pending");
      item.append(el("span", { class: "sr-only" }, ok ? "Listo: " : "Pendiente: "), el("span", {}, label));
      return item;
    }));
  }

  function validateEmail() {
    const input = form.elements.email;
    const bad = Boolean(text(input.value)) && !validEmail(input.value);
    input.setAttribute("aria-invalid", String(bad));
    document.getElementById("email-error").hidden = !bad;
  }

  function fillForm() {
    [...PERSONAL, ...LONG].forEach((key) => { form.elements[key].value = data[key] || ""; });
    Object.keys(SECTIONS).forEach((key) => renderEntries(key));
    validateEmail();
    renderPaper();
    renderChecklist();
  }

  [...PERSONAL, ...LONG].forEach((key) => {
    form.elements[key].addEventListener("input", (event) => { data[key] = event.target.value; changed(); });
  });
  form.elements.email.addEventListener("blur", validateEmail);
  form.addEventListener("submit", (event) => event.preventDefault());
  form.querySelectorAll("[data-add]").forEach((button) => {
    const key = button.dataset.add;
    button.append(SECTIONS[key].add);
    button.addEventListener("click", () => {
      data[key].push({});
      renderEntries(key, data[key].length - 1);
      changed();
    });
  });

  const isEmpty = () => ![...PERSONAL, ...LONG].some((key) => text(data[key])) &&
    !Object.keys(SECTIONS).some((key) => data[key].some(hasContent));

  document.getElementById("cv-example").addEventListener("click", () => {
    if (!isEmpty() && !window.confirm("El ejemplo reemplazará lo que escribiste. ¿Quieres continuar?")) return;
    data = normalize(JSON.parse(JSON.stringify(EXAMPLE)));
    fillForm();
    save();
    status.textContent = "Ejemplo cargado. Los datos son ficticios: reemplázalos por los tuyos.";
  });

  document.getElementById("cv-erase").addEventListener("click", () => {
    if (!window.confirm("Se borrarán todos los datos de tu hoja de vida en este navegador. No se puede deshacer. ¿Borrar?")) return;
    store.remove(KEY);
    data = blank();
    fillForm();
    status.textContent = "Datos borrados de este navegador.";
  });

  // The browser suggests the page title as the PDF file name.
  const pageTitle = document.title;
  window.addEventListener("beforeprint", () => { document.title = "Hoja de vida - " + (text(data.name) || "sin nombre"); });
  window.addEventListener("afterprint", () => { document.title = pageTitle; });
  document.querySelectorAll("[data-print]").forEach((button) => button.addEventListener("click", () => window.print()));

  fillForm();
})();
