// Select elements
const buttons = document.querySelectorAll('.grid > button');
const previousDisplay = document.querySelector('.previos');
const currentDisplay = document.querySelector('.mine');

let currentOperand = '';
let previousOperand = '';
let operation = null;

// Update the screen
function updateDisplay() {
  currentDisplay.textContent = currentOperand || '0';
  previousDisplay.textContent = previousOperand + (operation || '');
}

// Clear all
function clearAll() {
  currentOperand = '';
  previousOperand = '';
  operation = null;
  updateDisplay();
}

// Delete last number
function deleteNumber() {
  currentOperand = currentOperand.toString().slice(0, -1);
  updateDisplay();
}

// Choose operation
function chooseOperation(op) {
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
  updateDisplay();
}

// Compute the result
function compute() {
  let result;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;

  switch (operation) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '÷':
      result = current === 0 ? 'Error' : prev / current;
      break;
    default:
      return;
  }

  currentOperand = result.toString();
  previousOperand = '';
  operation = null;
  updateDisplay();
}

// Handle number or dot input
function appendNumber(num) {
  if (num === '.' && currentOperand.includes('.')) return;
  currentOperand += num;
  updateDisplay();
}

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value >= '0' && value <= '9' || value === '.') {
      appendNumber(value);
    } else if (value === '+' || value === '-' || value === '*' || value === '÷') {
      chooseOperation(value);
    } else if (value === '=') {
      compute();
    } else if (value === 'AC') {
      clearAll();
    } else if (value === 'DEL') {
      deleteNumber();
    }
  });
});

// Initialize
updateDisplay();
