// Recuperar datos del usuario desde localStorage
let userData = JSON.parse(localStorage.getItem("userData"));

const btnIniciar = document.getElementById("btnIniciar");

btnIniciar.addEventListener("click", () => {
  if (!userData) {
    alert("Debes iniciar sesión primero.");
    window.location.href = "formulario.html";
    return;
  }

  const metodo = document.querySelector('input[name="metodo"]:checked');
  if (!metodo) {
    alert("Por favor selecciona un método de viaje");
    return;
  }

  // Capturar valores del formulario de búsqueda
  const origen = document.getElementById("origen").value;
  const destino = document.getElementById("destino").value;
  const fechaIda = document.getElementById("fechaIda").value;
  const fechaVuelta = document.getElementById("fechaVuelta").value;
  const pasajeros = document.getElementById("pasajeros").value;

  if (!origen || !destino || !fechaIda || pasajeros < 1) {
    alert("⚠️ Por favor completa todos los campos obligatorios.");
    return;
  }

  // Generar número aleatorio de 6 dígitos
  const codigo = Math.floor(100000 + Math.random() * 900000);

  // Guardar datos del viaje y usuario en localStorage
  localStorage.setItem("tiqueData", JSON.stringify({
    nombres: userData.nombres,
    apellidos: userData.apellidos,
    metodo: metodo.value,
    codigo: `TRAVELGO-${codigo}`,
    origen,
    destino,
    fechaIda,
    fechaVuelta,
    pasajeros
  }));

  // Guardar método de transporte para transporte.html
  localStorage.setItem("metodoTransporte", metodo.value);

  // Redirigir a la página de transportes
  window.location.href = "transporte.html";
});



  //menu hamburguesa 

    document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menu-btn");
    const menuLinks = document.getElementById("menu-links");

    menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});