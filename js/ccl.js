function calcular(operacion) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(num1) || isNaN(num2)) {
    alert("⚠️ Ingresa ambos números antes de calcular.");
    resultado.value = "";
    return;
  }

  let res;
  switch (operacion) {
    case '+': res = num1 + num2; break;
    case '-': res = num1 - num2; break;
    case '*': res = num1 * num2; break;
    case '/':
      if (num2 === 0) {
        alert("❌ No se puede dividir entre 0");
        resultado.value = "";
        return;
      }
      res = num1 / num2;
      break;
  }

  resultado.value = res.toFixed(2);
}
