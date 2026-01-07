document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");
  if (menuBtn && menuLinks) {
    menuBtn.addEventListener("click", () => menuLinks.classList.toggle("show"));
  }

  // Formulario
  const form = document.getElementById("formReserva");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const reserva = {
      nombre: document.getElementById("nombre").value.trim(),
      documento: document.getElementById("documento").value.trim(),
      telefono: document.getElementById("telefono").value.trim(),
      fechaLlegada: document.getElementById("fechaLlegada").value,
      fechaSalida: document.getElementById("fechaSalida").value,
      noches: Number(document.getElementById("noches").value),
      huespedes: Number(document.getElementById("huespedes").value),
    };

    localStorage.setItem("reservaUsuario", JSON.stringify(reserva));
    // Redirige a la lista de hoteles
    window.location.href = "destino.html";
  });
});
