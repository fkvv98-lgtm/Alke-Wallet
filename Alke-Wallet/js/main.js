// =======================
// DATOS INICIALES
// =======================
let saldo = localStorage.getItem("saldo")
  ? parseInt(localStorage.getItem("saldo"))
  : 0;

let transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

// =======================
// LOGIN
// =======================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "admin@admin.com" && password === "1234") {
      window.location.href = "menu.html";
    } else {
      document.getElementById("loginError").textContent =
        "Credenciales incorrectas";
    }
  });
}

// =======================
// MOSTRAR SALDO
// =======================
const saldoHTML = document.getElementById("saldo");

if (saldoHTML) {
  saldoHTML.textContent = `$${saldo}`;
}

// =======================
// CONTACTOS
// =======================
const selectContacto = document.getElementById("contacto");

if (selectContacto) {
  contactos.forEach((c) => {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    selectContacto.appendChild(option);
  });
}

function agregarContacto() {
  const nuevoContacto = document
    .getElementById("nuevoContacto")
    .value.trim();

  if (nuevoContacto !== "" && !contactos.includes(nuevoContacto)) {
    contactos.push(nuevoContacto);
    localStorage.setItem("contactos", JSON.stringify(contactos));
    alert("Contacto guardado correctamente");
    window.location.reload();
  } else {
    alert("Contacto inválido o ya existente");
  }
}

// =======================
// DEPOSITAR
// =======================
function depositar() {
  const monto = parseInt(document.getElementById("montoDeposito").value);

  if (monto > 0) {
    saldo += monto;
    transacciones.push(`Depósito: +$${monto}`);
    guardarDatos();
    alert("Depósito realizado con éxito");
    window.location.href = "menu.html";
  } else {
    alert("Ingrese un monto válido");
  }
}

// =======================
// ENVIAR DINERO
// =======================
function enviarDinero() {
  const monto = parseInt(document.getElementById("montoEnvio").value);
  const contacto = document.getElementById("contacto").value;

  if (monto > 0 && monto <= saldo && contacto !== "") {
    saldo -= monto;
    transacciones.push(`Envío a ${contacto}: -$${monto}`);
    guardarDatos();
    alert("Transferencia realizada con éxito");
    window.location.href = "menu.html";
  } else {
    alert("Datos inválidos o saldo insuficiente");
  }
}

// =======================
// MOSTRAR TRANSACCIONES
// =======================
const lista = document.getElementById("listaTransacciones");

if (lista) {
  if (transacciones.length === 0) {
    const li = document.createElement("li");
    li.className = "list-group-item text-muted";
    li.textContent = "No hay transacciones registradas";
    lista.appendChild(li);
  } else {
    transacciones.forEach((t) => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = t;
      lista.appendChild(li);
    });
  }
}

// =======================
// GUARDAR DATOS
// =======================
function guardarDatos() {
  localStorage.setItem("saldo", saldo);
  localStorage.setItem("transacciones", JSON.stringify(transacciones));
}
