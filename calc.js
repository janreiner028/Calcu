const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let currentInput = '';
let operator = '';
let firstOperand = '';
let resultDisplayed = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value >= '0' && value <= '9' || value === '.') {
            if (resultDisplayed) {
                currentInput = '';
                resultDisplayed = false;
            }

            //para hindi doble ang decimal
            if (value === '.' && currentInput.includes('.')) return;
            currentInput += value;
            display.textContent = currentInput;
        } else if (['+', '-', '*', '/'].includes(value)) {
            if (currentInput === '' && firstOperand === '') return;
            if (firstOperand && operator && currentInput) {
                firstOperand = operate(firstOperand, currentInput, operator);
                display.textContent = firstOperand;
            } else {
                firstOperand = currentInput;
            }
            operator = value;
            currentInput = '';
            resultDisplayed = false;
        } else if (value === '=') {
            if (firstOperand && operator && currentInput) {
                const result = operate(firstOperand, currentInput, operator);
                display.textContent = result;
                firstOperand = result;
                currentInput = '';
                operator = '';
                resultDisplayed = true;
            }
        } else if (value === 'C') {
            currentInput = '';
            operator = '';
            firstOperand = '';
            display.textContent = '0';
            resultDisplayed = false;
        }
    });
});

function operate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+': return (a + b).toString();
        case '-': return (a - b).toString();
        case '*': return (a * b).toString();
        case '/': return b !== 0 ? (a / b).toString() : 'Error';
        default: return b.toString();
    }
}