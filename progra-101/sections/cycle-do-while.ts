export let battery = 0;

/*console.log('--- Inicio WHILE ---');
while (battery > 0) {
  console.log('WHILE -> batería:', battery);
  battery--;
}

console.log ()

console.log('--- Inicio DO WHILE ---');
let battery2 = 0;
do {
  console.log('DO WHILE -> batería:', battery2);
  battery2--;
} while (battery2 > 0);

console.log();
*/

console.log ('Dinero Banco');

let accountBank: number = 1000;
let withdrawal: number = 300;

if (withdrawal > accountBank) {
  // Primero revisa si desde el inicio no alcanza
  console.log('Retiro mayor al saldo disponible.');
} else {
  // Si entró aquí, sabemos que sí alcanza al menos para 1 retiro
  while (accountBank >= withdrawal) {
    accountBank -= withdrawal;
    console.log(`Retiraste ${withdrawal}. Saldo restante: ${accountBank}`);
  }
  console.log(`Ya no alcanza para otro retiro. Saldo final: ${accountBank}`);
}

/*
let accountBank: number = 300;
let withdrawal: number = 500;

do {
  if (accountBank >= withdrawal) {
    accountBank -= withdrawal;
    console.log(`Retiraste ${withdrawal} | Saldo restante: ${accountBank}`);
  } else {
    console.log(`Retiro mayor al saldo. Saldo disponible: ${accountBank}`);
  }
} while (accountBank >= withdrawal);
*/