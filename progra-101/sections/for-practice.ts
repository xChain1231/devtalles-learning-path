// * Sección 3: Práctica de ciclo for (3 ejercicios progresivos)

export { };

// ----------------------------------------------------------------------------
// TODO 1 (Fácil): Cuenta regresiva de cohete
//   Usa un for que cuente hacia atrás del 10 al 1 (10, 9, 8... 1)
//   y al salir del for imprime '¡Despegue!'.
// ----------------------------------------------------------------------------

for (let i = 10; i >= 1; i--) {

    if (i <= 3) {
        console.log('Preparense Para El Despegue en...', i);
    } else {
        console.log(i)
    }
}
console.log('Despegue!')



// ----------------------------------------------------------------------------
// TODO 2 (Medio): for + if + break
//   Usa un for del 1 al 15:
//   - Imprime cada número.
//   - Si i === 7, imprime también '¡Número de la suerte!'.
//   - Si i === 12, imprime 'Llegamos al límite' y detén el ciclo con break.
// ----------------------------------------------------------------------------



// ----------------------------------------------------------------------------
// TODO 3 (Retador): La alcancía (Acumulador)
//   Ahorras $10 cada día durante 5 días:
//   1. Afuera del for crea: let totalSaved: number = 0;
//   2. En un for del día 1 al 5, suma 10 a totalSaved e imprime: Día 1: $10 ...
//   3. Al salir del for imprime: Total ahorrado: $50
// ----------------------------------------------------------------------------

