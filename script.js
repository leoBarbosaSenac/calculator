
const calculator = document.querySelector("#calculator");
const display = document.querySelector("#display");

const expression = {
    currentValue: "",
    previousValue: "",
    operator: "",
    result: null,
};

calculator.addEventListener("click", (event) => {
    const button = event.target;

    if (button.tagName !== "BUTTON") return;

    switch (button.id) {
        case "btn1":
        case "btn2":
        case "btn3":
        case "btn4":
        case "btn5":
        case "btn6":
        case "btn7":
        case "btn8":
        case "btn9":
        case "btn0":
            expression.currentValue += button.textContent;
            break;

        case "btnAddition":
            expression.previousValue = expression.currentValue;
            expression.currentValue = "";
            expression.operator = "+";
            break;

        case "btnSubtraction":
            expression.previousValue = expression.currentValue;
            expression.currentValue = "";
            expression.operator = "-";
            break;

        case "btnMultiplication":
            expression.previousValue = expression.currentValue;
            expression.currentValue = "";
            expression.operator = "*";
            break;

        case "btnDivision":
            expression.previousValue = expression.currentValue;
            expression.currentValue = "";
            expression.operator = "/";
            break;

        case "btnEqual":
            const a = Number(expression.previousValue);
            const b = Number(expression.currentValue);

            switch (expression.operator) {
                case "+":
                    expression.result = a + b;
                    break;
                case "-":
                    expression.result = a - b;
                    break;
                case "*":
                    expression.result = a * b;
                    break;
                case "/":
                    expression.result = b !== 0 ? a / b : "Erro";
                    break;
            }
            
            expression.currentValue = String(expression.result);
            break;

        case "btnClear":
            expression.currentValue = "";
            expression.previousValue = "";
            expression.operator = "";
            expression.result = null;
            break;
    }

    display.textContent = expression.currentValue || "0";
});
