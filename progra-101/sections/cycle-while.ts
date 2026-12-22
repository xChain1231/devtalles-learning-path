console.log ('Start Program');
console.log();

export let gasTank: number = 25;

while (gasTank > 0) {

    console.log('Gasolina Restante: ', gasTank);

    if (gasTank <= 3) {

        console.log('Alerta gasolina en reserva');
    }

        gasTank = gasTank - 1 // Por clean Code, debe ser legible y comprensible
    //  gasTank--; // forma corta;
}
console.log('Ya no tiene Gasolina!');
