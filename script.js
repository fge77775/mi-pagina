const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
  mensaje.textContent = "¡Funciona, Frank!";
});

const sumar = document.getElementById("sumar");

sumar.addEventListener("click", function () {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  document.getElementById("resultado").textContent = "Resultado: " + (a + b);
});

function operar(simbolo) {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  let r;
  if (simbolo === "-") r = a - b;
  if (simbolo === "*") r = a * b;
  if (simbolo === "/") r = b === 0 ? "No se puede dividir entre 0" : a / b;
  document.getElementById("resultado").textContent = "Resultado: " + r;
}

document.getElementById("restar").addEventListener("click", function () { operar("-"); });
document.getElementById("multiplicar").addEventListener("click", function () { operar("*"); });
document.getElementById("dividir").addEventListener("click", function () { operar("/"); });