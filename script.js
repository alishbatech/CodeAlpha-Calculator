
const display = document.querySelector('.display'); 
const buttons = document.querySelectorAll('button'); 

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = e.target.innerText;

        if (buttonText === 'AC') {
            currentInput = "";
            display.value = "0"; 
        }
       
        else if (buttonText === 'DEL') {
            
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput || "0"; 
        }
        
        else if (buttonText === '=') {
            try {
              
                let result = eval(currentInput);
                currentInput = String(result);
                display.value = currentInput;
            } 
            catch (error) {
                display.value = "Error";
                currentInput = "";
            }
        }
        else {
            currentInput += buttonText;
            display.value = currentInput; 
        }
    });
});