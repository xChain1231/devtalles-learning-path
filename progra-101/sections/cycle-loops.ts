// Ciclos y Loops

let gasTank: number = 10;

while (gasTank > 0) {
    console.log('Gasolina Restante: ', gasTank);

    if (gasTank <= 3) {
        console.log('Alerta gasolina en reserva');
    }
    gasTank--; // forma corta;
}
console.log('Ya no tiene Gasolina!')
