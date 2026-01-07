document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("infoReserva");
  const reserva = JSON.parse(localStorage.getItem("reservaUsuario"));
  const hotel = JSON.parse(localStorage.getItem("hotelSeleccionado"));

  if (!reserva) {
    contenedor.innerHTML = "<p>No se encontraron datos de reserva. Vuelve al formulario.</p>";
    return;
  }

  let total = null;
  if (hotel && typeof hotel.precioNoche === "number") {
    total = hotel.precioNoche * reserva.noches * reserva.huespedes;
  }

  // Mostrar resumen inicial
  contenedor.innerHTML = `
    <h3>📋 Resumen de tu reserva</h3>
    <div class="reserva-grid">
      <div class="reserva-detalles">
        <p><strong>Nombre:</strong> ${reserva.nombre}</p>
        <p><strong>Documento:</strong> ${reserva.documento}</p>
        <p><strong>Teléfono:</strong> ${reserva.telefono}</p>
        <p><strong>Fecha de llegada:</strong> ${reserva.fechaLlegada}</p>
        <p><strong>Fecha de salida:</strong> ${reserva.fechaSalida}</p>
        <p><strong>Noches:</strong> ${reserva.noches}</p>
        <p><strong>Huéspedes:</strong> ${reserva.huespedes}</p>
        ${hotel ? `<p class="total">Total estimado: $${total}</p>` : ""}
      </div>
      <div class="reserva-hotel">
        ${hotel ? `
          <h4>🏨 Hotel seleccionado</h4>
          <img src="${hotel.imagen}" alt="${hotel.titulo}">
          <p><strong>${hotel.titulo}</strong></p>
          <p>Precio por noche: $${hotel.precioNoche}</p>
        ` : ""}
      </div>
    </div>
    <button id="btnPagar">Pagar</button>
  `;

  // Referencias a secciones de pago
  const metodosPago = document.getElementById("metodosPago");
  const detallePago = document.getElementById("detallePago");
  const subirComprobante = document.getElementById("subirComprobante");
  const inputComprobante = document.getElementById("inputComprobante");

  // Mostrar opciones de pago
  const btnPagar = document.getElementById("btnPagar");
  if (btnPagar && metodosPago) {
    btnPagar.addEventListener("click", () => {
      metodosPago.classList.remove("oculto");
    });
  }

  // Manejo de selección de método
  const opciones = document.querySelectorAll(".opcion-pago");
  opciones.forEach(btn => {
    btn.addEventListener("click", () => {
      const metodo = btn.dataset.metodo;
      detallePago.innerHTML = "";
      if (subirComprobante) subirComprobante.classList.remove("oculto");

      if (metodo === "pagoMovil") {
        const randomRef = Math.floor(Math.random() * 1000000000);
        detallePago.innerHTML = `
          <p><strong>Pago Móvil</strong></p>
          <p>Documento: 12.345.678</p>
          <p>Banco: 0102 - BANCO DE VENEZUELA</p>
          <p>Telefono: 0412 1234 567</p>
          <img src="img/qrcode_chrome.png" alt="QR Pago Móvil">
        `;
      } else if (metodo === "tarjeta") {
        detallePago.innerHTML = `
          <p><strong>Tarjeta de Crédito</strong></p>
          <p>Número de cuenta: 0102 1122 3311 1234</p>
          <img src="img/qrcode_chrome.png" alt="QR Tarjeta">
        `;
      } else if (metodo === "efectivo") {
        detallePago.innerHTML = `
          <p><strong>Pago en Recepción</strong></p>
          <p>TraveGo – Agencia de Viajes Turísticos: <br>Nos ubicamos en la Avenida Principal de Santa Teresa del Tuy, <br>frente a la Plaza Bolívar de Santa Teresa, Estado Miranda, Venezuela.</p>
          <p>🕒 Atención: 24/7</p>
        `;
        if (subirComprobante) subirComprobante.classList.add("oculto"); // no se necesita comprobante
      }
    });
  });

  // Verificar comprobante
  if (inputComprobante) {
    inputComprobante.addEventListener("change", () => {
      if (inputComprobante.files.length > 0) {
        alert("✅ Pago verificado exitosamente");
        
      // 🔹 Ocultar el apartado de métodos de pago  
      document.getElementById("metodosPago").classList.add("oculto");
  
        // Actualizar tarjeta con confirmación
        contenedor.innerHTML = `
          <h3>🎉 Reserva Confirmada</h3>
          <div class="reserva-grid">
            <div class="reserva-detalles">
              <p><strong>Nombre:</strong> ${reserva.nombre}</p>
              <p><strong>Documento:</strong> ${reserva.documento}</p>
              <p><strong>Teléfono:</strong> ${reserva.telefono}</p>
              <p><strong>Fecha de llegada:</strong> ${reserva.fechaLlegada}</p>
              <p><strong>Fecha de salida:</strong> ${reserva.fechaSalida}</p>
              <p><strong>Noches:</strong> ${reserva.noches}</p>
              <p><strong>Huéspedes:</strong> ${reserva.huespedes}</p>
              <p class="total">Total pagado: $${total}</p>
              <p style="color:green;font-weight:bold;">✔ Tu reserva está confirmada</p>
            </div>
            <div class="reserva-hotel">
              <h4>🏨 Hotel seleccionado</h4>
              <img src="${hotel.imagen}" alt="${hotel.titulo}">
              <p><strong>${hotel.titulo}</strong></p>
              <p>Precio por noche: $${hotel.precioNoche}</p>
            </div>
          </div>
        `;
      }
    });
  }
});

