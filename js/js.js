// Saludo al cargar la página
window.onload = function() {
  alert("👋 Bienvenido al sistema de Nómina");
}

// Confirmar antes de limpiar formulario
function confirmarLimpiar() {
  return confirm("¿Seguro que quieres limpiar el formulario?");
}

// Función para validar que un input sea número positivo
function validarNumero(idCampo) {
  let campo = document.getElementById(idCampo);
  if (campo.value < 0) {
    alert("⚠️ El valor no puede ser negativo");
    campo.value = "";
  }
}

// Calcular Nómina
function calcularNomina() {
  let id = document.getElementById("idEmpleado").value.trim();
  let nombre = document.getElementById("nombre").value.trim();
  let horas = parseFloat(document.getElementById("horas").value);
  let costo = parseFloat(document.getElementById("costo").value);

  // Validaciones
  if (id === "" || nombre === "" || isNaN(horas) || isNaN(costo)) {
    alert("⚠️ Todos los campos son obligatorios");
    return;
  }
  if (horas < 0 || costo <= 0) {
    alert("⚠️ Ingresa valores válidos en horas y costo");
    return;
  }

  // Cálculos
  let horasNormales = horas > 40 ? 40 : horas;
  let horasExtras = horas > 40 ? horas - 40 : 0;
  let subtotal = (horasNormales * costo) + (horasExtras * costo * 2);
  let ispt = subtotal * 0.10;
  let total = subtotal - ispt;

  // Mostrar en los campos
  document.getElementById("horasNormales").value = horasNormales;
  document.getElementById("horasExtras").value = horasExtras;
  document.getElementById("subtotal").value = "$" + subtotal.toFixed(2);
  document.getElementById("ispt").value = "$" + ispt.toFixed(2);
  document.getElementById("total").value = "$" + total.toFixed(2);

  // Mostrar resultados en otra página con tabla
  document.write(`
    <h2>Resumen de Nómina</h2>
    <table border="1" cellpadding="8" cellspacing="0">
      <tr><th>Campo</th><th>Valor</th></tr>
      <tr><td><b>ID Empleado</b></td><td>${id}</td></tr>
      <tr><td><b>Nombre</b></td><td>${nombre}</td></tr>
      <tr><td><b>Horas Normales</b></td><td>${horasNormales}</td></tr>
      <tr><td><b>Horas Extras</b></td><td>${horasExtras}</td></tr>
      <tr><td><b>Subtotal</b></td><td>$${subtotal.toFixed(2)}</td></tr>
      <tr><td><b>ISPT (10%)</b></td><td>$${ispt.toFixed(2)}</td></tr>
      <tr><td><b>Monto a Pagar</b></td><td><b>$${total.toFixed(2)}</b></td></tr>
    </table>
    <br>
    <button onclick="location.reload()">Regresar</button>
  `);
}

// Validación automática al salir de los campos numéricos
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("horas").addEventListener("blur", function() {
    validarNumero("horas");
  });
  document.getElementById("costo").addEventListener("blur", function() {
    validarNumero("costo");
  });
});
