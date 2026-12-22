// Tarea: Tabla de Multiplicar (ej. 10 x 1 = 10 ... hasta 10 x 50 = 500)
//
// 📝 Comentarios de revisión del profe (para corregir en la próxima sesión):
// 1. ✅ Bien: Definiste correctamente `base = 10` y `limit = 50`, y usaste un ciclo `for` porque sabes cuántas vueltas son.
// 2. 🔍 Bug 1 — Estás modificando `base` en el `for`:
//    En una tabla de multiplicar, `base` (10) debe quedarse FIJO.
//    Necesitas un contador aparte (por ejemplo `let i = 1; i <= limit; i++`) que recorra del 1 al 50.
// 3. 🔍 Bug 2 — Falta la multiplicación en el `console.log`:
//    Ahora mismo imprime "Tabla Del: 10, 11, 12... 50".
//    Para mostrar la tabla real, dentro del `for` calcula `base * i` e imprime algo como:
//    `${base} x ${i} = ${base * i}`
// 4. 💡 Tip de TypeScript: Agrega `export` (ej. `export let base: number = 10;`) para aislar este archivo como módulo.

let base = 10

let limit = 50;


for (base; base <= limit; base++){

    console.log('Tabla Del:', base);
}