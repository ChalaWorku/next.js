const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Herrega 'string' keessa jiru kalleattiin herrega
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}