// * Sección 3: Tarea de notas (A, B, C, D, F) aplicando DRY y Fail-Fast

export let studentNote: number = 90;

// * DRY: declaramos gradeLetter una sola vez para usar un único console.log al final
let gradeLetter: string;

// * Fail-Fast: validar primero si está FUERA de rango (0 a 100) usando ||
// ! Ojo: usar && aquí (< 0 && > 100) es imposible y crea código muerto
// ? Recuerda: si esta alarma da false, es buena noticia (la nota es válida)

if (studentNote < 0 || studentNote > 100) {
    gradeLetter = 'Nota inválida';
} else if (studentNote >= 90) {
    gradeLetter = 'A';
} else if (studentNote >= 80) {
    gradeLetter = 'B';
} else if (studentNote >= 70) {
    gradeLetter = 'C';

} else {
    gradeLetter = 'F | Reprobado';
}

console.log('La nota del estudiante es:', gradeLetter);

