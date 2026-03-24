let output = document.getElementById("output-value");

// Add number

function addNumber(num) {

    output.innerText += num;

    

}

// Add operator

function addOperator(op) {

    output.innerText += op;

    console.log(output.innerText);

}

// Clear all

function clearScreen() {

    output.innerText = "";

}

// Remove last digit

function backspace() {

    output.innerText = output.innerText.slice(0, -1);

}

// Calculate result

function calculate() {

    try {

        output.innerText = eval(output.innerText); //eval(5+4) => 9

    } catch {

        output.innerText = "Error";

    }

}

// Button events

let buttons = document.querySelectorAll("button");

console.log(buttons);

buttons.forEach((button) => {

    button.onclick = function () {

        let value = this.innerText;

        if (value >= 0 && value <= 9) {

            addNumber(value);

        } else if (value === "C") {

            clearScreen();

        } else if (value === "CE") {

            backspace();

        } else if (value === "=") {

            calculate();

        } else {

            addOperator(value);

        }

    };

});