(function () {
  "use strict";
  var C = window.INVITACION;
  var MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  var fecha = new Date(C.fechaISO);

  /* Para mostrar la fecha tal como se escribió (sin desfase de zona horaria)
     tomamos año/mes/día directamente del texto ISO. */
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(C.fechaISO);
  var anio = +m[1], mes = +m[2] - 1, dia = +m[3];

  /* ---------- Datos de texto ---------- */
  var datos = {
    nombres: C.nombres, promo: C.promo, colegio: C.colegio, carrera: C.carrera, horaTexto: C.horaTexto, vestimenta: C.vestimenta,
    mesTexto: MESES[mes], diaTexto: String(dia), anioTexto: String(anio)
  };
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var k = el.getAttribute("data-bind");
    if (datos[k] == null) return;
    if (Array.isArray(datos[k])) {
      datos[k].forEach(function (n) { var sp = document.createElement("span"); sp.textContent = n; el.appendChild(sp); });
    } else el.textContent = datos[k];
  });
  document.getElementById("lugar").innerHTML = C.lugar.map(function (l) {
    return l.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }).join("<br>");
  document.getElementById("btnMapa").href = C.mapsUrl;

  /* ---------- Invitados ---------- */
  (function invitados() {
    var n = C.invitadosMax || 4;
    document.getElementById("guestNum").textContent = n;
    document.getElementById("guestWord").textContent = n === 1 ? "persona" : "personas";
    var box = document.getElementById("guestIcons");
    for (var i = 0; i < n; i++) {
      box.insertAdjacentHTML("beforeend",
        '<svg viewBox="0 0 24 30" fill="none" stroke="#f0cf6a" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="5"/><path d="M3 28c0-7 4-11 9-11s9 4 9 11"/></svg>');
    }
  })();

  /* ---------- Marca ---------- */
  (function marca() {
    var M = C.marca || {};
    if (M.nombre) document.getElementById("brandName").textContent = M.nombre;
    var ig = document.getElementById("brandIg"), wa = document.getElementById("brandWa");
    if (M.instagram) ig.href = "https://instagram.com/" + String(M.instagram).replace(/^@/, "");
    if (M.whatsapp) wa.href = "https://wa.me/" + M.whatsapp + "?text=" +
      encodeURIComponent("Hola, vi la invitación de graduación y quiero consultar por un diseño.");
  })();

  /* ---------- Calendario ---------- */
  (function calendario() {
    document.getElementById("calTitle").textContent = MESES[mes] + " " + anio;
    var grid = document.getElementById("calGrid");
    ["DOM","LUN","MAR","MIER","JUE","VIER","SAB"].forEach(function (d) {
      var e = document.createElement("div"); e.className = "dow"; e.textContent = d; e.setAttribute("role", "columnheader"); grid.appendChild(e);
    });
    var primero = new Date(anio, mes, 1).getDay();
    var total = new Date(anio, mes + 1, 0).getDate();
    for (var i = 0; i < primero; i++) grid.appendChild(document.createElement("div"));
    for (var d = 1; d <= total; d++) {
      var c = document.createElement("div");
      c.className = "day" + (d === dia ? " event" : "");
      c.setAttribute("role", "gridcell");
      var s = document.createElement("span"); s.textContent = d; c.appendChild(s);
      if (d === dia) c.setAttribute("aria-label", "Día de la graduación: " + d);
      grid.appendChild(c);
    }
  })();

  /* ---------- Cuenta regresiva ---------- */
  var ids = ["cd-d", "cd-h", "cd-m", "cd-s"].map(function (i) { return document.getElementById(i); });
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var diff = Math.max(0, fecha.getTime() - Date.now());
    var s = Math.floor(diff / 1000);
    var v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    v.forEach(function (n, i) { ids[i].textContent = pad(n); });
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Sobre ---------- */
  var env = document.getElementById("envelope");
  var intro = document.getElementById("intro");
  var inv = document.getElementById("invitacion");
  var opened = false;
  function abrir() {
    if (opened) return; opened = true;
    env.classList.add("open");
    intro.classList.add("is-open");
    document.body.classList.remove("locked");
    inv.removeAttribute("aria-hidden");
    window.scrollTo(0, 0);
    setTimeout(function () { intro.style.display = "none"; }, 1800);
    observar();
  }
  env.addEventListener("click", abrir);

  /* ---------- Aparición al desplazar ---------- */
  function observar() {
    var els = document.querySelectorAll(".reveal, .hero__photo");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Confirmar por WhatsApp ---------- */
  document.getElementById("rsvpText").textContent =
    "Tu presencia hará de este día aún más especial para mi, aguardo tu confirmación" +
    (C.fechaLimiteConfirmacion ? " hasta el " + C.fechaLimiteConfirmacion : "");
  var selC = document.getElementById("rsvpCant");
  for (var q = 1; q <= (C.invitadosMax || 4); q++) {
    var op = document.createElement("option"); op.value = q;
    op.textContent = q + (q === 1 ? " persona" : " personas"); selC.appendChild(op);
  }
  var dlg = document.getElementById("rsvpDialog"), go = document.getElementById("rsvpGo"),
      inNombre = document.getElementById("rsvpNombre");
  function actualizar() {
    var txt = "¡Hola! Confirmo mi asistencia a la graduación de " + C.nombres[0] +
      " (" + dia + " de " + MESES[mes] + " de " + anio + "). Nombre: " + (inNombre.value.trim() || "(nombre)") +
      ". Cantidad de personas: " + selC.value + ".";
    go.href = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(txt);
  }
  document.getElementById("btnConfirmar").addEventListener("click", function () {
    actualizar(); if (dlg.showModal) dlg.showModal();
  });
  document.getElementById("rsvpCancel").addEventListener("click", function () { dlg.close(); });
  [inNombre, selC].forEach(function (el) { ["input", "change"].forEach(function (ev) { el.addEventListener(ev, actualizar); }); });
  go.addEventListener("click", function (e) {
    if (!inNombre.value.trim()) { e.preventDefault(); inNombre.focus(); return; }
    setTimeout(function () { dlg.close(); }, 300);
  });

  /* ---------- Destellos dorados de fondo ---------- */
  (function destellos() {
    var cv = document.getElementById("sparkles"), cx = cv.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var W, H, P = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
    function mk() {
      return { x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.8 + .4) * dpr,
        vy: -(Math.random() * .25 + .05) * dpr, vx: (Math.random() - .5) * .12 * dpr,
        a: Math.random() * Math.PI * 2, s: Math.random() * .02 + .008,
        c: Math.random() < .7 ? "240,207,106" : "90,160,255" };
    }
    size(); addEventListener("resize", size);
    for (var i = 0; i < (innerWidth < 600 ? 38 : 70); i++) P.push(mk());
    (function loop() {
      cx.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.a += p.s;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        var o = (Math.sin(p.a) + 1) / 2 * .8 + .1;
        cx.beginPath(); cx.fillStyle = "rgba(" + p.c + "," + o + ")";
        cx.shadowColor = "rgba(" + p.c + ",.9)"; cx.shadowBlur = 8 * dpr;
        cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
      });
      requestAnimationFrame(loop);
    })();
  })();
})();
