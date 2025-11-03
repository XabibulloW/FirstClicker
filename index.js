const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
const target = document.getElementById('target');
const clear = document.getElementById('clear');

let son;
let number;
let zero;

plus.onclick = function(){
    son = target.textContent;
    son++;
    target.textContent = son;
}

minus.onclick = function() {
    number = target.textContent;
    number--;
    target.textContent = number;
}

clear.onclick = function() {
    target.textContent = 0;
}