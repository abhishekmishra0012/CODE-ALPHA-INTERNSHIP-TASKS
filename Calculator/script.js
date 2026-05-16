let input = document.getElementById('txt-field');
let buttons = document.querySelectorAll('button');
let expression = "";

let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            expression = eval(expression);
            input.value = expression;
        } else if (e.target.innerHTML == 'AC') {
            expression = "";
            input.value = expression;
        }else if(e.target.innerHTML == 'DEL'){
            expression = expression.slice(0, -1);
            input.value = expression;
        } else {
            expression += e.target.innerHTML;
            input.value = expression;
        }

    })
})

document.addEventListener('keydown', (e) => {
    const key = e.key;
    e.preventDefault();

    if (!isNaN(key) || "+-*/%.".includes(key)) {
        expression += key;
        input.value = expression;
    } else if (key === 'Enter') {
        try {
            expression = eval(expression);
            input.value = expression;
        } catch {
            input.value = "Error";
            expression = "";
        }
    } else if (key === 'Backspace') {
       expression = expression.slice(0, -1);
        input.value = expression;
   } else if (key === 'Escape') {
        expression = '';
        input.value = '';
    }
});




