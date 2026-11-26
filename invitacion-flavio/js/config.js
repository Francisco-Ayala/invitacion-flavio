/* ============================================================
   CONFIGURACIÓN — edita solo este archivo para cambiar datos
   ============================================================ */
window.INVITACION = {
  // Un nombre por línea. Agrega o quita nombres de la lista.
  nombres: ["Flavio David Ayala García"],
  promo: "Promo 2026",
  colegio: "Colegio Nacional General Ignacio Genes",
  // Cantidad de personas por invitación
  invitadosMax: 4,

  // Confirmación por WhatsApp. Número con código de país, sin + ni espacios.
  whatsapp: "595981905180",
  // Texto de fecha límite (ej: "30 de noviembre"). Vacío = no se muestra.
  fechaLimiteConfirmacion: "",
  carrera: "Bachillerato Científico con Énfasis en Ciencias Sociales",

  // Fecha y hora del evento (hora de Paraguay/Argentina: UTC-03:00)
  fechaISO: "2026-12-18T21:00:00-03:00",
  horaTexto: "21:00 HS",

  lugar: ["Cancha Club 27 de Diciembre", "Gral. Genes - Caraguatay"],
  // Pega aquí el enlace exacto de Google Maps del lugar si lo tienes
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" +
           encodeURIComponent("Cancha Club 27 de Diciembre, Gral. Genes, Caraguatay, Paraguay"),

  vestimenta: "ELEGANTE",

  // Marca del diseñador (pie de la invitación)
  marca: {
    nombre: "FA.DISEÑOS_DIGITALES",
    instagram: "fa.disenos_digitales",   // solo el usuario, sin @ ni enlace
    whatsapp: "595981905180"     // número con código de país, sin +
  }
};
