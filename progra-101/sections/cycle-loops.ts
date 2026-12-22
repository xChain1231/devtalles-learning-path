// Ciclos y Loops

export let gasTank: number = 10;

while (gasTank > 0) {

    console.log('Gasolina Restante: ', gasTank);

    if (gasTank <= 3) {

        console.log('Alerta gasolina en reserva');
    }

        gasTank = gasTank - 1 // Por clean Code, debe ser legible y comprensible
    //  gasTank--; // forma corta;
}
console.log('Ya no tiene Gasolina!');


//For

for(let testNumber = 1; testNumber <= 10; testNumber= testNumber +1) {
    console.log ('Imprimir Numeros', testNumber);
}