
// If 
/*
console.log('Start Program!');
console.log();

export let isTired: boolean = true; // Puedes Alternar True o False

if (isTired) {
    console.log('Take a Coffe');
} else {
    console.log('Take a Rest');
}

console.log();
console.log('End Program!');
*/


// if else
// Puedes agregar mas if, pero en algún momento puede saturar el programa y es más díficil de leer y comprender.

/*
export let grade: number = 69;

if (grade >= 90){
    console.log ('Pasaste con (A)');

} else if (grade >=80) {
    console.log ('Pasaste con (B)');

} else if (grade >=70) {
    console.log ('Pasaste on (C)');

}else {
    console.log ('Reprobaste');
    console.log ('Necesitas Estudiar Más')  
}
*/

/*Tarea 
Realizar un programa que muestre la nota
del alumno como: A, B, C, D, F
donde:

A: >= 90
B: >= 80
C: >= 70
D: >= 60
F: < 60
*/


//Ejemplo 1

/*
let studentNote: number = 60;

if (studentNote >= 90) {
    console.log ('La nota del Alummno es: A');

} else if (studentNote >= 80) {
    console.log ('La nota del Alummno es: B');

} else if (studentNote >= 70) {
    console.log ('La nota del Alummno es: C');

} else if (studentNote >= 60){
    console.log ('La nota del Alummno es: D');

} else {
    console.log ('La nota del Alummno es: F')
}
*/

//Ejemplo 2


export let studentNote: number = 85;
let gradeLetter: string; // Podemos utilizar para declarar variables, en alguna condicion o bloque de codigo, etc.

if (studentNote < 0 || studentNote > 100){ // esto nos permite validar que la condicion no permita aceptar numeros invalidos o mayor a lo que una nota representa.
    gradeLetter = 'Notas Invalidas';

} else if (studentNote >= 90){
    gradeLetter = 'A';

} else if (studentNote >= 80){
    gradeLetter = 'B';

} else if (studentNote >= 70){
    gradeLetter = 'C';

} else {
    gradeLetter ='F | Reprobado';
}

console.log ('La Nota Del Estudiante Es: ', gradeLetter);


//Switch
/*export let trafficLight: number = 3;

switch (trafficLight) {
    case 1:
        console.log('Semafaro en Rojo, Espera');
        break;

    case 2:
        console.log('Semafaro en Amarillo, Preparate');
        break;

    case 3:
        console.log('Semafaro en Verde, puedes pasar');
        break;

    default:
        console.log('Color de Semafaro Invalido');
}
*/

/*export let trafficLight: string = 'red';

switch (trafficLight) {
    case 'green':
        console.log('avanzar');
        break;
    case 'yellow':
        console.log('Preparate Para Detenerte');
        break;
    case 'red':
        console.log('Detenerse');
        break;
    default:
        console.log('Color de semefaro invalido');
}
*/
