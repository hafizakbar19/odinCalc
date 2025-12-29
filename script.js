const display = document.getElementById("display");
let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetDisplay = false;

function appendNumber(number) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = "";
    shouldResetDisplay = false;
  }
  display.textContent += number;
}

function setOperator(operator) {
  if (currentOperator !== null) evaluate();
  firstOperand = display.textContent;
  currentOperator = operator;
  shouldResetDisplay = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondOperand = display.textContent;
  display.textContent = roundResult(
    operate(currentOperator, parseFloat(firstOperand), parseFloat(secondOperand))
  );
  currentOperator = null;
}

function operate(operator, a, b) {
  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": 
      if (b === 0) return "Error!";
      return a / b;
    default: return null;
  }
}

function roundResult(number) {
  return Math.round(number * 1000) / 1000;
}

function clear() {
  display.textContent = "0";
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
}

function backspace() {
  display.textContent = display.textContent.slice(0, -1) || "0";
}

document.querySelectorAll(".digit").forEach(button => {
  button.addEventListener("click", () => appendNumber(button.textContent));
});

document.querySelectorAll(".operator").forEach(button => {
  button.addEventListener("click", () => setOperator(button.dataset.operator));
});

document.querySelector(".equals").addEventListener("click", evaluate);
document.querySelector('[data-action="clear"]').addEventListener("click", clear);
document.querySelector('[data-action="backspace"]').addEventListener("click", backspace);
