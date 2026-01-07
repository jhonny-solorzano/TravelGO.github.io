document.addEventListener("DOMContentLoaded", () => {
  const resumen = document.getElementById("transporteConfirmado");
  const detallePago = document.getElementById("detallePago");
  const subirComprobante = document.getElementById("subirComprobante");
  const inputComprobante = document.getElementById("inputComprobante");

  const transporteConfirmado = localStorage.getItem("transporteConfirmado");
  if (transporteConfirmado) {
    resumen.textContent = `Has confirmado el transporte: ${transporteConfirmado}`;
  }

  document.querySelectorAll(".opcion-pago").forEach(btn => {
    btn.addEventListener("click", () => {
      const metodo = btn.dataset.metodo;
      detallePago.innerHTML = "";
      subirComprobante.classList.remove("oculto");

      if (metodo === "pagoMovil") {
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
          <p>Ubicación: TravelGo – Agencia de Viajes Turísticos<br>
          Santa Teresa del Tuy, Estado Miranda, Venezuela</p>
          <p>🕒 Atención: 24/7</p>
        `;
        subirComprobante.classList.add("oculto");
      }
    });
  });

  // Al subir comprobante, generar el tique final y redirigir
  inputComprobante.addEventListener("change", () => {
    if (inputComprobante.files.length > 0) {
      alert("✅ Pago verificado exitosamente");

      // Recuperar el viaje y el usuario guardados en reservar.js
      const viajeData = JSON.parse(localStorage.getItem("tiqueData"));
      const transporte = localStorage.getItem("transporteConfirmado");

      if (!viajeData) {
        alert("No se encontró la información del viaje. Vuelve a solicitar el viaje.");
        window.location.href = "reservar.html";
        return;
      }

      // Generar nuevo código final (si quieres reemplazar el anterior)
      const codigoFinal = "TRAVELGO-" + Math.floor(Math.random() * 1000000);

      const tiqueFinal = {
        ...viajeData,
        transporte,
        codigo: codigoFinal
      };

      localStorage.setItem("tiqueData", JSON.stringify(tiqueFinal));

      window.location.href = "tiques_generado.html";
    }
  });
});
