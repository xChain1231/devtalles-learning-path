// * Sección 3: Ciclo for (Úsalo cuando sabes cuántas vueltas dar)

export {};

// * Las 3 piezas juntas: inicio (i = 1) | condición (i <= 10) | paso (i++)
for (let i = 1; i <= 10; i++) {
    console.log('Número impreso:', i);

    // * break detiene el ciclo inmediatamente sin esperar a llegar a 10
    if (i === 5) {
        break;
    }
}
