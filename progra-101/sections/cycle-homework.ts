// * Sección 3: Tarea — Tabla de multiplicar con ciclo for

export let base: number = 10;
let limit: number = 50;

// * Arriba (for) solo cuenta las vueltas (i++); adentro calcula e imprime (base * i)
// ! Nunca pongas i * base en la 3.ª cajita del for: no guarda nada ni hace avanzar el contador
for (let i = 1; i <= limit; i++) {
    console.log(`${base} x ${i} = ${base * i}`);
}
