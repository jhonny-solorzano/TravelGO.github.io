const formRegistro = document.getElementById("formRegistro");
const errorRegistro = document.getElementById("errorRegistro");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

let userData = {}; // Guardamos datos temporalmente

formRegistro.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombres = document.getElementById("nombres").value;
  const apellidos = document.getElementById("apellidos").value;
  const contacto = document.getElementById("contacto").value;
  const password = document.getElementById("password").value;
  const password2 = document.getElementById("password2").value;
  const condiciones = document.getElementById("condiciones").checked;

  if (password !== password2) {
    errorRegistro.textContent = "❌ Las contraseñas no coinciden";
    return;
  }

  if (password.length < 6 || password.length > 10) {
    errorRegistro.textContent = "❌ La contraseña debe tener entre 6 y 10 caracteres";
    return;
  }

  if (!condiciones) {
    errorRegistro.textContent = "❌ Debes aceptar las condiciones";
    return;
  }

  // Guardamos datos completos
  userData = { nombres, apellidos, contacto, password };

  // Ocultamos registro y mostramos login
  registerForm.style.display = "none";
  loginForm.style.display = "block";
});

// ...tu código de registro se mantiene igual...

const formLogin = document.getElementById("formLogin");
const errorLogin = document.getElementById("errorLogin");

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();

  const loginContacto = document.getElementById("loginContacto").value;
  const loginPassword = document.getElementById("loginPassword").value;

  if (loginContacto === userData.contacto && loginPassword === userData.password) {
    alert(`Bienvenido ${userData.nombres} ${userData.apellidos}!`);

    // Guardar datos del usuario en localStorage
    localStorage.setItem("userData", JSON.stringify(userData));

    // Redirigir a solicitar viajes (usa el nombre REAL del archivo)
    window.location.href = "reserva.html"; 
  } else {
    errorLogin.textContent = "❌ Credenciales incorrectas";
  }
});


function togglePassword(id) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}