let users = {};

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;

  if (users[user]) {
    showMessage("El usuario ya existe.");
  } else {
    users[user] = pass;
    showMessage("Cuenta creada exitosamente.");
  }
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("logUser").value;
  const pass = document.getElementById("logPass").value;

  if (users[user] && users[user] === pass) {
    showMessage("Inicio de sesión exitoso.");
  } else {
    showMessage("Usuario o contraseña incorrectos.");
  }
});

function showMessage(msg) {
  document.getElementById("message").textContent = msg;
}
