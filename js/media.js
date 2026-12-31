// Fills the video, podcast, form and team areas from js/config.js.
(function () {
  "use strict";
  const { el, externalLink } = window.Site;
  const config = window.SITE_CONFIG;
  const slot = (name) => document.querySelector('[data-slot="' + name + '"]');

  const video = slot("video");
  if (video && /^[\w-]{11}$/.test(config.videoYouTubeId)) {
    video.replaceChildren(el("iframe", {
      class: "media-frame", title: "Video: tu ruta al primer empleo en tecnología", loading: "lazy", allowfullscreen: "",
      referrerpolicy: "strict-origin-when-cross-origin",
      src: "https://www.youtube-nocookie.com/embed/" + config.videoYouTubeId
    }));
  }

  const podcast = slot("podcast");
  if (podcast && config.podcastFile) {
    podcast.replaceChildren(el("audio", { controls: "", preload: "metadata", src: config.podcastFile, "aria-label": "Podcast: tu primer empleo en tecnología" }));
  }

  const form = slot("form");
  if (form && /^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//.test(config.feedbackFormUrl)) {
    const parts = [];
    if (config.feedbackFormUrl.includes("docs.google.com")) {
      const embed = new URL(config.feedbackFormUrl);
      embed.searchParams.set("embedded", "true");
      parts.push(el("iframe", { class: "form-frame", title: "Formulario de comentarios", loading: "lazy", src: embed.href }));
    }
    parts.push(externalLink(config.feedbackFormUrl, "Abrir el formulario en Google Forms", "btn"));
    form.replaceChildren(...parts);
  }

  const team = slot("team");
  if (team) {
    team.replaceChildren(...config.team.map((member) => {
      const item = el("li");
      item.append(el("strong", {}, member.name));
      const facts = el("dl", { class: "facts" });
      [["Rol", member.role], ["Carrera", member.program], ["Ficha", member.group]].forEach(([term, value]) => {
        if (!value) return;
        const row = el("div");
        row.append(el("dt", {}, term), el("dd", {}, value));
        facts.append(row);
      });
      if (facts.children.length) item.append(facts);
      return item;
    }));
  }
})();
