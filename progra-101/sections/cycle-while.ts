// * Sección 3: Ciclo while (Miro primero, actúo después — 0 o más vueltas)

export {};

// ----------------------------------------------------------------------------
// Ejemplo 1: Tanque de gasolina con alerta de reserva
// ----------------------------------------------------------------------------

let gasTank: number = 25;

// ! Cuidado: si el contador queda fuera del while o dentro del if, ocurre un ciclo infinito
while (gasTank > 0) {
    console.log('Gasolina restante:', gasTank);

    if (gasTank <= 3) {
        console.log('Alerta: gasolina en reserva');
    }

    gasTank--; // * Equivalente a gasTank = gasTank - 1
}

console.log('¡Ya no tiene gasolina!');
console.log();

// ----------------------------------------------------------------------------
// Ejemplo 2: Vidas de un personaje
// ----------------------------------------------------------------------------

let pjLife: number = 50;

while (pjLife > 0) {
    console.log('Vidas restantes:', pjLife);

    if (pjLife <= 3) {
        console.log('Alerta: pocas vidas restantes');
    }

    pjLife--;
}

console.log('¡Ya te quedaste sin vida!');
console.log();

// ----------------------------------------------------------------------------
// Ejemplo 3: Mini-Cajero (Fail-Fast + while)
// ----------------------------------------------------------------------------

let accountBank: number = 1000;
let withdrawal: number = 300;

// * Fail-Fast: validamos primero antes de entrar al while (evita código inalcanzable adentro)
if (withdrawal > accountBank) {
    console.log('Retiro mayor al saldo disponible.');
} else {
    // ? Usamos >= (no >) para permitir el retiro exacto cuando saldo === retiro (ej. 300 >= 300)
    while (accountBank >= withdrawal) {
        accountBank -= withdrawal;
        console.log(`Retiraste ${withdrawal}. Saldo restante: ${accountBank}`);
    }

    console.log(`Ya no alcanza para otro retiro. Saldo final: ${accountBank}`);
}
