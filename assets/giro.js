/* Home Mall giro: entrada por tienda y páginas separadas. */
(function () {
  const G = window.HM_GIRO;
  if (!G) return;
  const $ = (s, r) => (r || document).querySelector(s);

  function ev(clave, titulo) {
    if (typeof window.registrarVisitaEvento === "function") window.registrarVisitaEvento(clave, titulo);
  }

  const TITULOS = {
    consultorio: { short: "Roma Coletti", title: "Dra. Roma Coletti · Consultorio" },
    matteo: { short: "PuCo Tech", title: "PuCo Tech · Home Mall" },
    fajas: { short: "DIH Fajas", title: "DIH Fajas · Home Mall" },
    laboratorio: { short: "Arcalab", title: "Arcalab · Preoperatorios" },
    turismo: { short: "Turismo Médico", title: "Turismo Médico · Home Mall" }
  };

  function volverLink() {
    if ($(".giro-volver")) return;
    const a = document.createElement("a");
    a.href = G.volver || "index.html";
    a.className = "giro-volver";
    a.textContent = "← Volver a Home Mall";
    const top = document.querySelector("header.top");
    if (top && top.parentNode) top.after(a);
    else document.body.prepend(a);
    const meta = TITULOS[G.tienda];
    if (meta) {
      document.title = meta.title;
      const strong = document.querySelector("header.top .brand strong");
      if (strong) strong.textContent = meta.short;
    }
    const cart = document.getElementById("cartBtn");
    if (cart && (G.tienda === "consultorio" || G.tienda === "turismo")) cart.hidden = true;
  }

  function hideWelcome() {
    const w = $("#welcome");
    if (w) w.classList.add("gone");
  }

  function consultorioHero() {
    if (G.tienda !== "consultorio" || $("#giroHero")) return;
    const main = document.querySelector("main.viewer");
    const hero = document.createElement("section");
    hero.id = "giroHero";
    hero.className = "giro-hero";
    hero.innerHTML = `
      <p class="kh">Consultorio</p>
      <h1>Dra. Roma Coletti</h1>
      <p class="sub">Cirugía plástica · Contorno corporal</p>
      <p class="reg">CMP 60940 · RNE 30051 · <a href="https://draromacoletti.com/" target="_blank" rel="noopener">draromacoletti.com</a></p>
      <button type="button" class="giro-cta" id="giroAgenda">Agenda tu valoración</button>
      <figure class="giro-foto"><img src="assets/img/tiendas/consultorio.jpg" width="1600" height="900" alt="Recepción del consultorio. Sala en mármol y oro, sin personas."></figure>
      <div class="giro-sorteo-box" id="giroSorteoBox">
        <h2>Sorteo de Navidad</h2>
        <p>Una lipotransferencia con la Dra. Roma Coletti. Para inscribirte, entra a Recepción (más abajo) y toca Sorteo. No hay un atajo desde la entrada de Home Mall.</p>
        <div class="giro-reel" id="giroReel">
          <div class="wreel-stage">
            <video id="giroReelVideo" playsinline webkit-playsinline preload="metadata" controlslist="nodownload noplaybackrate" poster="assets/img/entrada/sorteo-homemall-completo-portada.jpg?v=20261129a">
              <source src="assets/video/sorteo-homemall-completo.mp4?v=20261129a" type="video/mp4">
            </video>
            <button type="button" class="wreel-play" id="giroReelPlay" aria-label="Reproducir el video del Sorteo de Navidad"><span class="wreel-play-ico" aria-hidden="true"></span></button>
          </div>
          <figcaption class="giro-reel-cap">Sorteo de Navidad</figcaption>
        </div>
        <button type="button" class="giro-cta sec" id="giroIrRecepcion">Ir a Recepción</button>
      </div>
      <div class="giro-svcs">
        <h2>Servicios</h2>
        <ul>
          <li class="giro-svc"><b>Contorno corporal</b><small>Lipoescultura, lipoabdominoplastia, mastopexia, implantes mamarios, braquioplastia, remodelación costal. Se indica tras evaluación.</small></li>
          <li class="giro-svc"><b>Videoconsulta</b><small>S/ 200 en Perú · US$ 62 en el extranjero. La fecha se coordina por WhatsApp.</small></li>
          <li class="giro-svc"><b>Interpretación de exámenes preoperatorios</b><small>Si ya tienes exámenes de otro cirujano, el equipo los revisa y entrega un informe.</small></li>
          <li class="giro-svc"><b>Postoperatorio y bienestar</b><small>Sesiones INDIBA, Retraction, Tensamax y terapia del dolor, según indicación médica. Precio a consultar.</small></li>
          <li class="giro-svc"><b>Rejuvenecimiento íntimo con Retraction</b><small>Precio a consultar, después de evaluación médica.</small></li>
          <li class="giro-svc" id="giroBiche"><b>Bichectomía</b><small>S/ 750 + IGV. Incluye preoperatorio, procedimiento, faja y control virtual a los 3 días.</small></li>
        </ul>
      </div>
      <p class="giro-label-rec" id="giroRecepcion">Recepción</p>
    `;
    if (main) main.prepend(hero);
    const agenda = () => { if (typeof window.abrirAgenda === "function") window.abrirAgenda(); };
    const ag = $("#giroAgenda");
    if (ag) ag.onclick = agenda;
    const bic = $("#giroBiche");
    if (bic) bic.onclick = () => { if (typeof window.abrirBichectomiaInfo === "function") window.abrirBichectomiaInfo(); };
    const irRec = $("#giroIrRecepcion");
    if (irRec) irRec.onclick = () => {
      const el = document.getElementById("stage");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    /* El video no abre el formulario. */
    const video = $("#giroReelVideo"), play = $("#giroReelPlay"), reel = $("#giroReel");
    if (video && play && reel) {
      const sync = () => reel.classList.toggle("playing", !video.paused && !video.ended);
      const toggle = (e) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (video.paused || video.ended) { video.muted = false; const p = video.play(); if (p && p.catch) p.catch(() => {}); }
        else video.pause();
      };
      play.addEventListener("click", toggle);
      video.addEventListener("click", toggle);
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
      video.addEventListener("ended", () => { try { video.currentTime = 0; } catch (err) {} sync(); });
    }
  }

  function tiendaIntro() {
    if ($("#giroIntro") || G.tienda === "consultorio" || G.tienda === "turismo" || G.tienda === "matteo") return;
    const data = {
      fajas: { kh: "Postoperatorio", h: "DIH Fajas", p: "Prendas de compresión postoperatoria. Elige un modelo o escribe a la tienda." },
      laboratorio: { kh: "Laboratorio clínico", h: "Arcalab", p: "Preoperatorios y exámenes. Sedes en Miraflores y San Borja. Escríbeles por WhatsApp para coordinar." }
    }[G.tienda];
    if (!data) return;
    const main = document.querySelector("main.viewer");
    const el = document.createElement("section");
    el.id = "giroIntro";
    el.className = "giro-intro";
    el.innerHTML = `<p class="kh">${data.kh}</p><h1>${data.h}</h1><p>${data.p}</p>`;
    if (main) main.prepend(el);
  }

  function turismoBloque() {
    if (G.tienda !== "turismo" || $("#giroTurismo")) return;
    const main = document.querySelector("main.viewer");
    const el = document.createElement("section");
    el.id = "giroTurismo";
    el.className = "giro-const";
    el.innerHTML = `
      <span class="badge">En construcción</span>
      <img src="assets/img/tiendas/turismo.jpg" alt="Lounge de Turismo Médico">
      <h1>Turismo Médico</h1>
      <p>Tratamientos en Perú para pacientes del extranjero. Esta tienda está en construcción.</p>
    `;
    if (main) main.prepend(el);
  }

  function pucoCatalogo() {
    if (G.tienda !== "matteo") return;
    const tryOpen = () => {
      const stores = (window.Galeria && Galeria.tiendaPorId) || {};
      const t = stores.matteo;
      if (t && typeof window.abrirBuscador === "function") {
        window.abrirBuscador(t);
      } else {
        const btn = document.getElementById("pucoAllBtn");
        if (btn) btn.click();
      }
      const box = document.getElementById("buscador");
      const h2 = document.querySelector("#buscador h2");
      if (box && box.classList.contains("open")) {
        if (h2) h2.textContent = "Catálogo PuCo Tech";
        return true;
      }
      return false;
    };
    if (!tryOpen()) setTimeout(tryOpen, 400);
    setTimeout(tryOpen, 1200);
  }

  function paginaEvento() {
    const map = {
      consultorio: ["giroConsultorio", "Página del consultorio Roma Coletti"],
      matteo: ["giroPuco", "Página de PuCo Tech"],
      fajas: ["giroFajas", "Página de DIH Fajas"],
      laboratorio: ["giroArcalab", "Página de Arcalab"],
      turismo: ["giroTurismo", "Página de Turismo Médico"]
    };
    const evn = map[G.tienda];
    if (evn) ev(evn[0], evn[1]);
  }

  function start() {
    document.body.classList.add("giro");
    document.body.classList.add("giro-" + (G.slug || G.tienda));
    hideWelcome();
    volverLink();
    consultorioHero();
    turismoBloque();
    tiendaIntro();
    paginaEvento();
    pucoCatalogo();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
  window.addEventListener("load", () => { if (G.tienda === "matteo") pucoCatalogo(); });
})();
