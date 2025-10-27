const textDisplay = document.getElementById('textDisplay');
const buttons = document.querySelectorAll('#buttonWrapper > button');

let currentValue = '';
let previousValue = '';
let operator = '';

function updateDisplay(value) {
  textDisplay.innerText = value || '0';
}

buttons.forEach((btn) => {
  const value = btn.dataset.value;

  btn.addEventListener('click', () => {

    // Handle Clear

    if (value === 'clear') {
      currentValue = '';
      previousValue = '';
      operator = '';
      updateDisplay('0');
      return;
    }

    // Handle Delete

    if (value === 'delete') {
      currentValue = currentValue.slice(0, -1);
      updateDisplay(currentValue);
      return;
    }

    // Handle Operator 

    if (['add', 'reduce', 'multiply', 'divide'].includes(value)) {
      if (currentValue === '') return; // jangan lanjut kalau belum ada angka
      operator = value;
      previousValue = currentValue;
      currentValue = '';
      return;
    }

    // Handle Result

    if (value === 'equal') {
      if (!previousValue || !currentValue || !operator) return;

      const prev = parseFloat(previousValue);
      const curr = parseFloat(currentValue);
      let result = 0;

      switch (operator) {
        case 'add': result = prev + curr; break;
        case 'reduce': result = prev - curr; break;
        case 'multiply': result = prev * curr; break;
        
        case 'divide':
            if ( prev === 0 && curr === 0 ) {
                result = `Result Is Undifined`;
            } 
            else if( curr === 0 ) {
                result = `Cannot Divide By Zero Number`; 
            }
            
            else {
                result = prev / curr; 
            }
            break;  
      }

      updateDisplay(result);
      previousValue = '';
      currentValue = result.toString();
      operator = '';
      return;
    }

    // Handle Dot

    if (value === 'dot') {
      if (!currentValue.includes('.')) {
        currentValue += '.';
      }
      updateDisplay(currentValue);
      return;
    }

    // default (angka) 

    //  Handle Zero Number Duplicate   
    
    
    if(currentValue === '0' && value === '0') return; 

    if (currentValue === '0') {
        currentValue = value; 
    }else {
        currentValue += value; 
    }

    updateDisplay(currentValue);
     
  });
});

updateDisplay('0');
