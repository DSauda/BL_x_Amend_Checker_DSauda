const valueAInput = document.getElementById('valueA');
const valueBInput = document.getElementById('valueB');
const compareButton = document.getElementById('compareButton');
const resultContainer = document.getElementById('result');

compareButton.addEventListener('click', () => {
  const valueA = parseFloat(valueAInput.value.trim());
  const valueB = parseFloat(valueBInput.value.trim());

  if (Number.isNaN(valueA) || Number.isNaN(valueB)) {
    showResult('Por favor, insira dois valores válidos.', 'warning');
    return;
  }

  if (valueA === valueB) {
    showResult(`Os valores são iguais: ${valueA}.`, 'success');
  } else if (valueA > valueB) {
    showResult(`Valor A (${valueA}) é maior que Valor B (${valueB}).`, 'success');
  } else {
    showResult(`Valor B (${valueB}) é maior que Valor A (${valueA}).`, 'success');
  }
});

function showResult(message, status) {
  resultContainer.textContent = message;
  resultContainer.classList.remove('success', 'warning');
  resultContainer.classList.add(status);
}
