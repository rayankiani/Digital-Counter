// Local & Global Scopes

// function greet() {
//     let a = 10;
//     console.log(a);
// }
// greet()

// Block Scope

// for ( let i = 1;  i<=10; i++ ) {
//     console.log(i);
// }

let heading = document.getElementById('head');
let increament = document.getElementById('add');
let decreament = document.getElementById('subtract');
let reset = document.getElementById('reset');

let count = 0;

increament.addEventListener('click', () => {
    count++
    heading.innerHTML = count
})

decreament.addEventListener('click', () => {
    if (count > 0) {
    count--
    heading.innerHTML = count
    }
})

reset.addEventListener('click', () => {
    count = 0
    heading.innerHTML = count
})