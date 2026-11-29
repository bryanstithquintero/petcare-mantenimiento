// HU-06: el proveedor puede aceptar, rechazar y avanzar el estado de cada solicitud.
(function () {
  const tabla = document.querySelector(".table tbody");
  if (!tabla) return;

  const contador = document.querySelector("#por-responder");
  const aviso = document.querySelector("#aviso-pendientes");
  const ESTADOS = {
    Aceptar: { badge: "st-aceptada", texto: "Aceptada", siguiente: "Iniciar atención" },
    Rechazar: { badge: "st-rechazada", texto: "Rechazada", siguiente: null },
    "Iniciar atención": { badge: "st-atencion", texto: "En atención", siguiente: "Marcar finalizada" },
    "Marcar finalizada": { badge: "st-finalizada", texto: "Finalizada", siguiente: null },
  };

  function actualizarPendientes() {
    const pendientes = tabla.querySelectorAll(".st-pendiente").length;
    if (contador) contador.textContent = pendientes;
    if (aviso) {
      aviso.hidden = pendientes === 0;
      aviso.querySelector("small").textContent =
        `Tienes ${pendientes} ${pendientes === 1 ? "solicitud pendiente" : "solicitudes pendientes"}. Responde antes de 24 horas para que el propietario no la pierda.`;
    }
  }

  tabla.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (!boton) return;
    const cambio = ESTADOS[boton.textContent.trim()];
    if (!cambio) return;
    const fila = boton.closest("tr");
    const badge = fila.querySelector(".badge");
    badge.className = `badge ${cambio.badge}`;
    badge.textContent = cambio.texto;
    const acciones = boton.parentElement;
    acciones.innerHTML = cambio.siguiente
      ? `<button class="btn btn-secondary btn-sm">${cambio.siguiente}</button>`
      : '<small class="muted">Sin acciones</small>';
    actualizarPendientes();
  });

  actualizarPendientes();
})();
