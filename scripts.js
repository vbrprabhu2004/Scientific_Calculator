const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    // Replace 'Math.log10(' with Math.log10 and handle pow separately
    let expression = display.value.replace('^', '**');
    let result = eval(expression);
    display.value = result;
  } catch (error) {
    display.value = 'Error';
  }
}
