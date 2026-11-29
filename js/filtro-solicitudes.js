// HU-02: los filtros por estado de "Mis solicitudes" ahora sí filtran la lista.
(function () {
  const grupo = document.querySelector('[aria-label="Filtrar por estado"]');
  if (!grupo) return;

  const ESTADOS = {
    "Todas": null,
    "Activas": ["st-pendiente", "st-aceptada", "st-atencion"],
    "Finalizadas": ["st-finalizada"],
    "Canceladas y rechazadas": ["st-cancelada", "st-rechazada"],
  };
  const chips = [...grupo.querySelectorAll("button")];
  const tarjetas = [...document.querySelectorAll("article")];

  grupo.addEventListener("click", (evento) => {
    const chip = evento.target.closest("button");
    if (!chip) return;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const permitidos = ESTADOS[chip.textContent.trim()];
    tarjetas.forEach((tarjeta) => {
      const badge = tarjeta.querySelector(".badge");
      const coincide = !permitidos || permitidos.some((c) => badge.classList.contains(c));
      tarjeta.hidden = !coincide;
    });
  });
})();
