// * Sección 3: Ciclo do-while (Actúo primero, miro después — mínimo 1 vuelta obligatoria)

export {};

// ----------------------------------------------------------------------------
// Experimento: while vs do-while cuando el valor inicial es 0
// ----------------------------------------------------------------------------

let batteryWhile: number = 0;

// ? Con 0, while NO se ejecuta ni una sola vez porque revisa la condición antes de entrar
while (batteryWhile > 0) {
    console.log('WHILE -> batería:', batteryWhile);
    batteryWhile--;
}

let batteryDoWhile: number = 0;

// ! Con 0, do-while SÍ se ejecuta 1 vez antes de revisar la condición al final
do {
    console.log('DO-WHILE -> batería:', batteryDoWhile);
    batteryDoWhile--;
} while (batteryDoWhile > 0);
