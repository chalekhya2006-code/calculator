const currentOperandElement = document.getElementById("current-operand");
const previousOperandElement = document.getElementById("previous-operand");

let currentOperand = "";
let previousOperand = "";
let operation = undefined;
let justCalculated = false;

function updateDisplay() {
    currentOperandElement.textContent = currentOperand || "0";

    if (operation) {
        previousOperandElement.textContent = `${previousOperand} ${operation}`;
    } else {
        previousOperandElement.textContent = previousOperand;
    }
}

function appendNumber(number) {
    if (justCalculated) {
        currentOperand = "";
        previousOperand = "";
        operation = undefined;
        justCalculated = false;
    }

    if (number === "." && currentOperand.includes(".")) return;

    if (number === "." && currentOperand === "") {
        currentOperand = "0";
    }

    currentOperand += number;
    updateDisplay();
}

function chooseOperation(selectedOperation) {
    if (currentOperand === "" && previousOperand === "") return;

    if (currentOperand === "" && operation) {
        operation = selectedOperation;
        updateDisplay();
        return;
    }

    if (previousOperand !== "" && currentOperand !== "") {
        calculate();
    }

    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = "";
    justCalculated = false;
    updateDisplay();
}

function calculate() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (Number.isNaN(prev) || Number.isNaN(current)) return;

    let result;

    switch (operation) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "×":
            result = prev * current;
            break;
        case "÷":
            if (current === 0) {
                currentOperand = "Error";
                previousOperand = "";
                operation = undefined;
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentOperand = String(Number(result.toFixed(10)));
    previousOperand = "";
    operation = undefined;
    justCalculated = true;
    updateDisplay();
}

function clearCalculator() {
    currentOperand = "";
    previousOperand = "";
    operation = undefined;
    justCalculated = false;
    updateDisplay();
}

function deleteNumber() {
    if (justCalculated || currentOperand === "Error") {
        clearCalculator();
        return;
    }

    currentOperand = currentOperand.slice(0, -1);
    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operation]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });
});

document.querySelector('[data-action="equals"]').addEventListener("click", calculate);
document.querySelector('[data-action="clear"]').addEventListener("click", clearCalculator);
document.querySelector('[data-action="delete"]').addEventListener("click", deleteNumber);

document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
        const operations = {
            "+": "+",
            "-": "-",
            "*": "×",
            "/": "÷"
        };
        chooseOperation(operations[key]);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();
