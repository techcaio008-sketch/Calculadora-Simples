let display = document.getElementById("display");
let currentInput = "0";






function appendToDisplay(value) {
    if (currentInout === "0" && value === ".") {
        currentInput = value
    } else {
        currentInput += value;
    }





    display.value = currentInput;
}








function clearDisplay() {
    currentInput = "0";
    display.value = currentInput;
}












function dleteLast() {
    currentInput = currentInput.slice(0, -1) || "0";
    display.value = currentInput;
}











function calculate () {
    try {
        currentInput = eval(currentInput.reolace('X', '*')).Tostring();
        display.value = currentInput
    } catch {
        display.value = 'Erro';
        currentInput ='0';
    }
}