// PetCare - estructura común de las páginas (encabezado y pie).
// Antes de la reingeniería este marcado estaba copiado en cada archivo HTML;
// ahora se define una sola vez aquí y cada página solo indica su rol y su página activa.
(function () {
  const LOGO =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">' +
    '<circle cx="6" cy="9" r="2.2"/><circle cx="10" cy="5.5" r="2.2"/><circle cx="14" cy="5.5" r="2.2"/>' +
    '<circle cx="18" cy="9" r="2.2"/><path d="M12 11c-3 0-6 3.5-6 6.2C6 19 7.4 20 9 20c1.3 0 2-.6 3-.6s1.7.6 3 .6' +
    'c1.6 0 3-1 3-2.8 0-2.7-3-6.2-6-6.2z"/></svg>';

  // Un perfil por cada tipo de usuario del prototipo
  const ROLES = {
    propietario: {
      inicio: "panel.html",
      iniciales: "LG",
      nombre: "Laura Gómez",
      menu: [
        ["panel.html", "Inicio"],
        ["buscar.html", "Buscar servicios"],
        ["mascotas.html", "Mis mascotas"],
        ["solicitudes.html", "Mis solicitudes"],
      ],
    },
    proveedor: {
      inicio: "proveedor.html",
      iniciales: "PS",
      nombre: "Peludos Spa",
      menu: [
        ["proveedor.html", "Solicitudes recibidas"],
        ["proveedor-servicios.html", "Mis servicios y horarios"],
      ],
    },
    admin: {
      inicio: "admin.html",
      iniciales: "AD",
      nombre: "Administrador",
      menu: [["admin.html", "Administración"]],
    },
  };

  const PIE = "PetCare - prototipo académico (Análisis y diseño de sistemas, Ibero 2026)";

  function encabezado(rol, actual) {
    const enlaces = rol.menu
      .map(([href, texto]) => `<a href="${href}"${href === actual ? ' aria-current="page"' : ""}>${texto}</a>`)
      .join("");
    return (
      '<div class="container">\n' +
      `<a class="brand" href="${rol.inicio}">${LOGO} PetCare</a>\n` +
      `<nav class="nav" aria-label="Principal">${enlaces}</nav>\n` +
      `<div class="user-chip"><span class="avatar avatar-sm">${rol.iniciales}</span>\n` +
      `<span>${rol.nombre}</span><a class="btn btn-ghost btn-sm" href="login.html">Salir</a></div>\n` +
      "</div>"
    );
  }

  const cabecera = document.querySelector("header.topbar[data-rol]");
  if (cabecera) {
    const rol = ROLES[cabecera.dataset.rol];
    if (rol) cabecera.innerHTML = encabezado(rol, cabecera.dataset.actual || "");
  }

  const pie = document.querySelector("footer[data-layout='pie']");
  if (pie) pie.textContent = PIE;
})();
