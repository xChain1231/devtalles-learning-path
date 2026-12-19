// * ============================================================================
// * REPASO GENERAL — SECCIÓN 2 Y SECCIÓN 3 (DECISIONES)
// * Instrucciones:
// *   1. Responde con tus propias palabras donde veas "// R:"
// *   2. Corrige los bugs en la Parte 3
// *   3. Escribe tu código desde cero en la Parte 4
// *   4. Cuando termines, avísame para leer tu archivo y revisarlo juntos
// * ============================================================================

export { };

// ----------------------------------------------------------------------------
// PARTE 1: DEFINICIONES EN TUS PALABRAS (Memoria Activa)
// ----------------------------------------------------------------------------

// ? 1. ¿Cuál es la diferencia entre usar "if / else if" y usar dos "if" separados?
// R: Cuando queremos evaluar 2 condiciones, utilizamos if /else if, esto nos permite ver los 2 caminos que toman una instrucción; If separados, funcionan cuando tenemos caminos u/o instrucciones separadas, es decir, evaluar condiciones independientes

// ? 2. ¿Cuándo conviene usar "switch" y cuándo conviene usar "if / else if"?
// R: Switch, lo utilizamos cuando tenemos valores literales exactos que podemos usar de casos, como un semafaro, que tiene rojo, verde, azul; else if, funciona cuando tenemos que medir valores no tan exactos, como el peso, la altura,etc.

// ? 3. ¿Cómo explicas con un ejemplo de la vida real la diferencia entre && y ||?
// R: Puedes salir de casa Sí haces la tarea y sí haces los quehaceres del hogar. || Puedes pagar la tarifa en formato Físico O Formato digital.

// ? 4. ¿Cómo se lee en español la condición: if (!isClosed) ?
// R: Sí (!NO está cerrada)

// ----------------------------------------------------------------------------
// PARTE 2: PREDICCIÓN MENTAL (Sin ejecutarlo todavía)
// ----------------------------------------------------------------------------

// ? 5. ¿Qué imprime exactamente este bloque? (escribe tu respuesta en R:)
let score: number = 92;

if (score >= 90) {
    console.log("Nivel Oro");
}
if (score >= 70) {
    console.log("Nivel Plata");
}
// R: Nivel Oro, Nivel Plata

// ? 6. ¿Qué imprime este bloque? (escribe tu respuesta en R:)
let isLoggedOut: boolean = false;

if (!isLoggedOut) {
    console.log("Sesión activa");
} else {
    console.log("Debes iniciar sesión");
}
// R: Sesión Activa, Sí (NO está Logueado, Sesión Activa)

// ----------------------------------------------------------------------------
// PARTE 3: CAZA Y CORRIGE EL BUG (Laboratorio de Errores)
// ----------------------------------------------------------------------------

// ! 7. Bug de seguridad: solo puede entrar si (tiene pase O es invitado) Y es mayor de 18.
// TODO: Corrige la condición del if para que un niño de 14 años con pase NO pueda entrar.
let hasPass: boolean = true;
let isGuest: boolean = false;
let age: number = 14;

if ((hasPass || isGuest) && age >= 18) {
    console.log("Bienvenido al evento");
} else {
    console.log("Acceso denegado");
}

// ! 8. Bug silencioso (fall-through) + Clean Code (Magic Numbers):
// TODO: (a) Arregla el bug para que solo imprima un mensaje.
// TODO: (b) Opcional Clean Code: cambia 1, 2, 3 por textos claros ('pequeño', 'mediano', 'grande').
let coffeeSize: string = "pequeño";

switch (coffeeSize) {
    case "pequeño":
        console.log("Café Pequeño");
        break;
    case "mediano":
        console.log("Café Mediano");
        break;
    case "grande":
        console.log("Café Grande");
        break;
    default:
        console.log("Tamaño inválido");
}

// ----------------------------------------------------------------------------
// PARTE 4: ESCRIBE TÚ DESDE CERO (Práctica Real)
// ----------------------------------------------------------------------------

// TODO 9. Crea una variable "battery" (number) de 0 a 100 y una variable "batteryStatus" (string).
//   - Si battery está fuera de rango (< 0 o > 100) -> 'Batería inválida' (Fail-Fast)
//   - Si es >= 80 -> 'Batería alta'
//   - Si es >= 30 -> 'Batería media'
//   - Si es < 30  -> 'Batería baja'
//   - Imprime el resultado usando UN SOLO console.log al final (DRY).

// Escribe tu código del Reto 9 aquí debajo:

let battery: number = 100;
let batteryStatus: string;

if (battery < 0 || battery > 100) {
    batteryStatus = "Batería inválida";
} else if (battery >= 80) {
    batteryStatus = "Batería Alta";
} else if (battery >= 30) {
    batteryStatus = "Batería Media";
} else {
    batteryStatus = "Batería Baja";
}

console.log("La Carga De La Batería es: ", batteryStatus);

// TODO 10. Reto final con ! (negación) y &&:
//   Crea dos variables booleanas: "hasInternet" (true) y "isServerDown" (false).
//   Si tienes internet Y el servidor NO está caído -> imprime 'Conectado a DevTalles'.
//   De lo contrario -> imprime 'Sin conexión'.

// Escribe tu código del Reto 10 aquí debajo:

let hasInternet: boolean = true;
let isServerDown: boolean = false;

if (hasInternet && !isServerDown) {
    console.log("Conectado a Devtalles");
} else {
    console.log("Sin conexión");
}
