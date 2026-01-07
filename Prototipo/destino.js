// Datos de hoteles con detalles (clave coincide con data-hotel)
const hotelesInfo = {
  paris: {
    titulo: "Aguamiel & Club de Montaña",
    descripcion: "Está ubicado en San Cristóbal, estado Táchira (Venezuela).",
    servicios: ["WiFi gratis", "Desayuno incluido", "Gastronomía", "Piscina", "Sala de Juegos", "Servicio al cuarto"]
  },
  madrid: {
    titulo: "Ara Merú Lodge",
    descripcion: "Ubicado en el Parque Nacional Canaima (estado Bolívar, Venezuela).",
    servicios: ["Piscina y Jacuzzi", "Desayuno buffet", "Gastronomía", "Spa", "Bar", "Gimnasio", "Baño Privado", "TV Satelital"]
  },
  cancun: {
    titulo: "Wyndham Concorde",
    descripcion: "Ubicado en Porlamar, Isla Margarita (estado Nueva Esparta, Venezuela).",
    servicios: ["Piscina al aire libre con solárium y bar", "Gastronomía", "Spa y Gimnasio con Masajes", "Wifi Gratis", "TV de pantalla plana", "Snacks y Bebidas junto a la piscina"]
  },
  roma: {
    titulo: "Hotel/Posada La Ardileña",
    descripcion: "Ubicado en el Parque Nacional Morrocoy, estado Falcón (Venezuela).",
    servicios: ["WiFi gratis", "Gastronomía", "Restaurante", "Servicio al cuarto", "Bar", "Personal bilingüe"]
  },
  nuevayork: {
    titulo: "Waka Wená Lodge",
    descripcion: "Ubicado en la Laguna de Canaima, Parque Nacional Canaima (estado Bolívar, Venezuela).",
    servicios: ["WiFi gratis", "Gastronomía", "12 suites de lujo", "Restaurante gourmet", "Gimnasio", "Minibar", "Servicio de transporte", "Paseos en lancha"]
  },
  buenosaires: {
    titulo: "La Laguna by LD",
    descripcion: "Ubicado en el Parque Nacional Archipiélago Los Roques (Gran Roque, Venezuela).",
    servicios: ["WiFi gratis", "Smart TV", "Restaurante", "Gastronomía", "Minibar", "Baño privado"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Menú
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");
  if (menuBtn && menuLinks) {
    menuBtn.addEventListener("click", () => menuLinks.classList.toggle("show"));
  }

  const botones = document.querySelectorAll(".reservar");
  const modal = document.getElementById("modal");
  const cerrar = document.getElementById("cerrar");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalDescripcion = document.getElementById("modal-descripcion");
  const modalServicios = document.getElementById("modal-servicios");
  const confirmarBtn = document.getElementById("confirmarHotel");

  let hotelTemporal = null; // guardamos temporalmente el hotel que se mostró en el modal

  // Abrir modal con información
  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const hotelKey = boton.getAttribute("data-hotel");
      const info = hotelesInfo[hotelKey];
      if (!info) return;

      modalTitulo.textContent = info.titulo;
      modalDescripcion.textContent = info.descripcion;
      modalServicios.innerHTML = "";
      info.servicios.forEach(servicio => {
        const li = document.createElement("li");
        li.textContent = servicio;
        modalServicios.appendChild(li);
      });

      // Tomar imagen y precio desde la card
      const card = boton.closest(".hotel-card");
      const imagen = card.querySelector("img").getAttribute("src");
      const precioNoche = Number(card.querySelector(".precio").dataset.usd);

      hotelTemporal = {
        titulo: info.titulo,
        descripcion: info.descripcion,
        servicios: info.servicios,
        imagen,
        precioNoche
      };

      modal.classList.remove("oculto");
    });
  });

  // Confirmar hotel (guarda selección y pasa a la página de resumen)
  confirmarBtn.addEventListener("click", () => {
    if (!hotelTemporal) return;
    localStorage.setItem("hotelSeleccionado", JSON.stringify(hotelTemporal));
    modal.classList.add("oculto");
    window.location.href = "hoteles_disponibles.html";
  });

  // Cerrar modal
  cerrar.addEventListener("click", () => modal.classList.add("oculto"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("oculto");
  });
});
