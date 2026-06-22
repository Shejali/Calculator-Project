/*Extracting values from button and screen*/
const screen = document.querySelector('.calc-screen');
const buttonGrid = document.querySelector('.btn');

let currentInput = "";

/*Setting up event listener to spot button clicks*/
buttonGrid.addEventListener('click', (e) => {

/*User must click the buttons on the calculator only to work*/
  if (!e.target.matches('button')) return;
/*Converting the clicked values to their actual values*/
  const clickedValue = e.target.innerText;

/*Converting "x" and "÷" to "*" and "/" respectively*/
  if (clickedValue === '=') {
    try {
      const sanitizedExpression = currentInput.replace(/x/g, '*').replace(/÷/g, '/');
    
      screen.value = eval(sanitizedExpression);
      
      currentInput = screen.value; 
    } catch (error) {
      screen.value = "Error";
      currentInput = "";
    }
    return;
  }
  /*Error message when invalid input given*/
  if (screen.value === "0" || screen.value === "Error") {
    currentInput = clickedValue;
  } else {
    currentInput += clickedValue;
  }
  screen.value = currentInput;
});