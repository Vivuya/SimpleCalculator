//Find the elements

const board = document.querySelector(".board");
const buttons = document.querySelectorAll(".buttons button");


//2 The notebook

let firstNumber = "";
let operator = "";
let secondNumber = "";


//3 Show something on the screen

function updateBoard(text){
    if (text === "") {
        board.textContent = "0";
    }else{
        board.textContent = text;
    }
}

function showExpression(){
    updateBoard(firstNumber + operator + secondNumber);
}

//4 Add a digit

function addDigit(digit){
    let current = operator === "" ? firstNumber : secondNumber;
    if (digit === "." && current.includes (".")) return;
    if (digit === "." && current === "") current = "0";
    if (current === "0" && digit !== ".") current = "";
    current += digit;
    if (operator === "" ){
        firstNumber = current;
     }else {
        secondNumber = current;
     }
          showExpression();
}



// 5 Choose an operator

function chooseOperator(op) {
    if (firstNumber === "") return;
    if (secondNumber !== "") calculate();
    if (firstNumber === "") return;
    operator = op;
        showExpression();
}



// 6 Calculate

function calculate() {
    if (firstNumber === "" || operator === ""  || secondNumber === "") return;

    const a = parseFloat(firstNumber);
    const b = parseFloat(secondNumber);
    let result;

    if (operator === "+"){
        result = a + b;
    }else if (operator === "-"){
        result = a - b;
    }else if (operator === "*"){
        result = a * b;
    }else if (operator === "/"){
     if (b === 0){
        board.textContent  = "Error";
        clearAll(false);
        return;
     }
     result = a / b;
    }
    result = Math.round(result * 1e10) / 1e10;
    board.textContent = result;
    firstNumber = String(result);
    operator = "";
    secondNumber = "";
}


// 7 Change the current number (+/- and %)

function ChangeCurrent (change){
    if (operator === ""){
        if (firstNumber === "") return;
        firstNumber = String(change(parseFloat(firstNumber)));
                showExpression();
    }else{
        if (secondNumber === "") return;
        secondNumber = String(change(parseFloat(secondNumber)))
               showExpression();
    }
}


// 8 Clear everything

function clearAll(showZero){
    firstNumber = "";
    operator = "";
    secondNumber = "";
    if (showZero) updateBoard("");
}



//9 Listen to the buttons

buttons.forEach(function(button){
    button.addEventListener("click", function(){
        const value = button.textContent;
        if (value === "A/C"){
            clearAll(true);
        }else if (value === "+/-"){
            ChangeCurrent(function (n) {
                return n * -1;  });
           
        }else if (value === "%"){
            ChangeCurrent(function (n){ return n / 100; 

            });
        }else if (value === "="){
            calculate();
        }else if (value === "+"  || value === "-"  || value === "*"  ||  value === "/") {
            chooseOperator(value)
        } else{
            addDigit(value);
        }
    })
})

updateBoard("");