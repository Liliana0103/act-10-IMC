function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    document.getElementById('resultado').innerText = 'Por favor ingresa valores válidos.';
    return;
  }

  const imc = peso / (altura * altura);
  let mensaje = '';

  if (imc < 18.5) mensaje = 'Bajo peso';
  else if (imc < 24.9) mensaje = 'Peso normal';
  else if (imc < 29.9) mensaje = 'Sobrepeso';
  else mensaje = 'Obesidad';

  document.getElementById('resultado').innerText = `Tu IMC es ${imc.toFixed(2)} - ${mensaje}`;
}
