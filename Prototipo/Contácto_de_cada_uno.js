document.addEventListener("DOMContentLoaded", () => {
  const botonesContactar = document.querySelectorAll(".btn-contactar");
  const modalContacto = document.getElementById("modal-contacto");
  const cerrarContacto = document.getElementById("cerrar-contacto");

  // Abrir modal al dar clic en cualquier botón "Contáctame"
  botonesContactar.forEach(boton => {
    boton.addEventListener("click", () => {
      modalContacto.classList.remove("oculto");
    });
  });

  // Cerrar modal con la X
  cerrarContacto.addEventListener("click", () => {
    modalContacto.classList.add("oculto");
  });

  // Cerrar modal haciendo clic fuera del contenido
  modalContacto.addEventListener("click", (e) => {
    if (e.target === modalContacto) {
      modalContacto.classList.add("oculto");
    }
  });
});

//menu hamburguesa 

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");

  menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});


// Obtener elementos modal del boton referencia bibliografica
const modal = document.getElementById("modal");
const btn = document.getElementById("btnReferencias");
const cerrar = document.querySelector(".cerrar");

// Abrir modal al hacer clic en el botón
btn.addEventListener("click", () => {
  modal.style.display = "block";
});

// Cerrar modal al hacer clic en la X
cerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
