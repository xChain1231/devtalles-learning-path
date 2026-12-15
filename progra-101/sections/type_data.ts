//string

export let firstName: string = "Jesús"
let lastName: string = "Ortiz";
// Aquí se concatenan las dos variables, pero no se muestra un espacio entre ellas

//Para que haya un espacio, se puede hacer de la siguiente forma: crear una variable fullName y agregar el  espacio + "  " + lastName

let fullName: string = firstName + " " + lastName;

console.log(fullName);
console.log(); // Espacio para separar los console.log


// Number

let number1: number = 10;
let number2: number = 30;

let sum: string = "El Total De La Suma es :" + (number1 + number2);

console.log(sum);

console.log(); // Espacio para separar los console.log

//Boolean

let isActive: boolean = true;
let isRunning: boolean = false;
let ishasKids: boolean = true;

//console.log("isActive?: ", isActive);
//console.log("isRunning?: ", isRunning);
//console.log("isHasKids?: ", isHasKids);

let statusMessage: string = `isActive? ${isActive} | isRunning? ${isRunning} | ishasKids? ${ishasKids}`;

console.log(statusMessage);