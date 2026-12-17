// * Sección 3: Estructuras de control — switch

// * Clean Code: usamos texto ('green', 'yellow', 'red') para evitar Magic Numbers (1, 2, 3)
export let trafficLight: string = 'red';

// ? Cuándo usar switch: cuando comparas UNA sola variable contra valores exactos
switch (trafficLight) {
    case 'green':
        console.log('Avanzar');
        break; // ! Sin break ocurre fall-through: ejecuta también el siguiente case sin dar error rojo

    case 'yellow':
        console.log('Prepárate para detenerte');
        break;

    case 'red':
        console.log('Detenerse');
        break;

    default:
        console.log('Color de semáforo inválido');
}

console.log()

let weekDay: number = 2;

if (weekDay <= 0) {
    // ! Para Prueba De Errores
    throw new Error('Día De La Semana Incorrecta');
}

switch (weekDay) {

    case 1:
        console.log('Es Lunes');
        break;

    case 2:
        console.log('Es Martes');
        break;
    case 3:
        console.log('Es Miercoles');
        break;

    default:
        console.log('Ninguna De Las Anteriores')
}