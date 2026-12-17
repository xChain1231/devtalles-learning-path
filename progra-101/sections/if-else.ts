// * Sección 3: Estructuras de control — if / else

console.log('Start Program!');

export let isTired: boolean = true;

// * Clean Code: en un solo boolean basta con if (isTired), no hace falta === true
// ! Ojo: isTired === true || isTired === false siempre es true y deja muerto el else
if (isTired) {
    console.log('Take a Coffee');
} else {
    console.log('Take a Rest');
}

// ? Por qué el orden importa: el if evalúa de arriba hacia abajo y frena en el primer true
export let grade: number = 69;

// * Regla: en rangos con >= pon siempre el número más alto arriba
if (grade >= 90) {
    console.log('Pasaste con (A)');
} else if (grade >= 80) {
    console.log('Pasaste con (B)');
} else if (grade >= 70) {
    console.log('Pasaste con (C)');
} else {
    console.log('Reprobaste — Necesitas estudiar más');
}

console.log('End Program!');

