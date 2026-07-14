//calculator
const userInput = document.querySelector('#user-input');
const buttons = document.querySelectorAll('button');

let inputArray = [];


buttons.forEach(
  button => button.addEventListener('click',(event) => {
  const buttonPressed = event.target.id;
  if(!("+-/%=XCBK").includes(buttonPressed)){
    userInput.value += buttonPressed;
  }
  switch(buttonPressed){
    case "+": 
    case "-": 
    case "X": 
    case "/": 
    case "%": {
      inputArray.push(userInput.value);
      inputArray.push(buttonPressed);
      userInput.value='';
      operate(inputArray);
    };
    break;
    case "=": userInput.value = inputArray[0];
    break;
    case "C": clearInput();
    break;
  }
}))


function operate(inputArray){
  // make an array and do the thing
  console.log(inputArray);
  if(inputArray.length >= 3){
    let result = 0;
    let operandOne = +inputArray[0];
    let operator = inputArray[1];
    let operandTwo = +inputArray[2];
    switch(operator){
      case '+' : result = operandOne + operandTwo;
      break;
      case '-' : result = operandOne - operandTwo;
      break;
      case '/' : (operandTwo == 0) 
                  ? userInput.value = "How am I supposed to divide nothing, HOW!" 
                  : result = operandOne / operandTwo;
      break;
      case '%' : result = operandOne % operandTwo;
      break;
      case 'X' : result = operandOne * operandTwo;
    }
    console.log(result);
    inputArray.splice(0, 3);
    inputArray.unshift(result);
    console.log(inputArray);
  }  
}

//clear the input
function clearInput(){
  userInput.value = '';
  inputArray = [];
}


// footer
const footer = document.querySelector('.copyright');
footer.textContent = `\u00A9 ${new Date().getFullYear()} ❤️ Kanu`;