// Interview practice: type filter, random question and answer timer.
(function () {
  "use strict";
  const cards = [...document.querySelectorAll(".qa")];
  const chips = [...document.querySelectorAll(".chip")];
  const count = document.querySelector("[data-count]");
  const question = document.getElementById("practice-question");
  const timer = document.getElementById("practice-timer");
  const announce = document.getElementById("practice-status");
  const startButton = document.getElementById("practice-start");
  const guideButton = document.getElementById("practice-guide");
  const LIMIT = 90;
  let current = null;
  let interval = null;

  const visible = () => cards.filter((card) => !card.hidden);
  const format = (seconds) => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

  function stop() {
    clearInterval(interval);
    interval = null;
    startButton.textContent = "Iniciar 90 segundos";
    timer.textContent = format(LIMIT);
  }

  function pick() {
    const pool = visible().filter((card) => card !== current);
    current = pool[Math.floor(Math.random() * pool.length)] || current;
    question.textContent = current.dataset.question;
    announce.textContent = "";
    stop();
  }

  startButton.addEventListener("click", () => {
    if (interval) {
      stop();
      announce.textContent = "Cronómetro detenido.";
      return;
    }
    const end = Date.now() + LIMIT * 1000;
    startButton.textContent = "Detener";
    announce.textContent = "Responde en voz alta.";
    interval = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      timer.textContent = format(left);
      if (left === 0) {
        stop();
        announce.textContent = "Tiempo. Compara tu respuesta con la guía.";
      }
    }, 250);
  });

  document.getElementById("practice-next").addEventListener("click", pick);
  guideButton.addEventListener("click", () => {
    current.open = true;
    current.scrollIntoView({ block: "center" });
    current.querySelector("summary").focus({ preventScroll: true });
  });

  chips.forEach((chip) => chip.addEventListener("click", () => {
    cards.forEach((card) => { card.hidden = Boolean(chip.value) && card.dataset.type !== chip.value; });
    chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
    count.textContent = "Mostrando " + visible().length + " de " + cards.length + " preguntas";
    pick();
  }));

  count.textContent = "Mostrando " + cards.length + " de " + cards.length + " preguntas";
  pick();
})();
