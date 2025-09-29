function calcularNomina() {
  // Obtener valores ingresados
  let horas = parseFloat(document.getElementById("horas").value) || 0;
  let costo = parseFloat(document.getElementById("costo").value) || 0;

  // Calcular horas normales y extras
  let horasNormales = Math.min(horas, 40);
  let horasExtras = horas > 40 ? horas - 40 : 0;

  // Calcular pagos
  let subtotal = (horasNormales * costo) + (horasExtras * costo * 2);
  let ispt = subtotal * 0.10;
  let total = subtotal - ispt;

  // Mostrar resultados en los inputs
  document.getElementById("horasNormales").value = horasNormales;
  document.getElementById("horasExtras").value = horasExtras;
  document.getElementById("subtotal").value = subtotal.toFixed(2);
  document.getElementById("ispt").value = ispt.toFixed(2);
  document.getElementById("total").value = total.toFixed(2);
}
