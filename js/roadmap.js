// Roadmap checklist with saved progress.
(function () {
  "use strict";
  const { store } = window.Site;
  const KEY = "fijoweb.roadmap";
  const boxes = [...document.querySelectorAll(".task input")];
  const stages = [...document.querySelectorAll(".stage")];
  const panel = document.querySelector(".progress-panel");
  const bar = panel.querySelector("[role=progressbar]");
  const label = document.getElementById("progress-label");
  const message = document.getElementById("progress-message");
  const saved = store.read(KEY, []);
  const done = new Set(Array.isArray(saved) ? saved : []);

  function render() {
    const total = boxes.length;
    const count = boxes.filter((box) => box.checked).length;
    const percent = Math.round((count / total) * 100);
    panel.style.setProperty("--done", count / total);
    bar.setAttribute("aria-valuenow", String(percent));
    bar.setAttribute("aria-valuetext", count + " de " + total + " tareas");
    label.textContent = count + " de " + total + " tareas";
    stages.forEach((stage) => {
      const own = [...stage.querySelectorAll("input")];
      stage.classList.toggle("is-done", own.every((box) => box.checked));
    });
    const next = stages.find((stage) => !stage.classList.contains("is-done"));
    message.textContent = next ? "Vas por: " + next.querySelector("h2").textContent : "¡Llegaste! Ruta completa.";
  }

  boxes.forEach((box) => {
    box.checked = done.has(box.id);
    box.addEventListener("change", () => {
      if (box.checked) done.add(box.id); else done.delete(box.id);
      store.write(KEY, [...done]);
      render();
    });
  });

  document.getElementById("roadmap-erase").addEventListener("click", () => {
    if (!window.confirm("Se borrará tu avance en este navegador. No se puede deshacer. ¿Borrar?")) return;
    store.remove(KEY);
    done.clear();
    boxes.forEach((box) => { box.checked = false; });
    render();
    message.textContent = "Avance borrado de este navegador.";
  });
  render();
})();
