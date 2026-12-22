# Learning Log — Sección 3: Estructuras de Control (Decisiones)

Bitácora ordenada **por temas** de mi aprendizaje en `progra-101/`.
En cada tema documento: **qué dudé o respondí**, **por qué me equivoqué**, **cómo llegué a la conclusión** y **la regla final**.

---

## Índice de Temas

1. [`if / else / else if` y Comparaciones](#1-if--else--else-if-y-comparaciones)
2. [Operadores Lógicos (`&&`, `||`), Paréntesis y Rangos](#2-operadores-lógicos---paréntesis-y-rangos)
3. [Operador `!` (Negación)](#3-operador--negación)
4. [`switch`, `break` y cuándo usar `switch` vs `if`](#4-switch-break-y-cuándo-usar-switch-vs-if)
5. [Clean Code, SRP y Herramientas del Entorno](#5-clean-code-srp-y-herramientas-del-entorno)
6. [Evolución en Mini-Tests](#6-evolución-en-mini-tests)

---

## 1. `if / else / else if` y Comparaciones

**Archivo:** `progra-101/sections/if-else.ts`

### 1.1. Lectura de comparaciones (`>=`, `<=`)

- **Mi duda / respuesta inicial:**
  - En `if (grade >= 60)` con `grade = 95`, respondí que era falso porque en mi mente lo volteé a `60 >= 95`.
- **Cómo llegué a la conclusión:**
  - Usando la analogía del **dinero en el bolsillo**: si tengo `$50` (`money = 50`) y un juego cuesta `$80`, `money >= 80` se lee `50 >= 80` → `false` (no me alcanza).
- **Regla final:**
  - Siempre sustituyo la variable **en su mismo lugar**, de izquierda a derecha, sin voltear los números.

### 1.2. `if / else if` encadenado vs dos `if` separados

- **Mi respuesta inicial:**
  - En el Mini-Test #1 (`temperature = 35`), respondí **C** (*"Hace calor y Clima agradable"*) pensando que ambos `else if` se imprimían.
  - Luego, en el Mini-Test #3 (dos `if` separados con `speed = 120`), empecé respondiendo **A**, pero dudé y razoné en voz alta: *"entiendo que el `else` es como el `break` de esto; si no hay `else` y los dos son verdaderos, se imprimen los dos"*.
- **Cómo llegué a la conclusión:**
  - Confirmé esa deducción: el `else` conecta los caminos (solo entra al primer `true`). Sin `else`, son preguntas independientes.
- **Regla final:**
  - **`if / else if`:** solo se ejecuta el **primer `true`** y salta el resto (en rangos `>=`, el número mayor va arriba).
  - **Dos `if` sueltos:** se evalúan los dos por separado; pueden imprimirse ambos.

### 1.3. `if` anidados (un `if` dentro de otro)

- **Mi respuesta en Mini-Test #3:**
  - Con `isLoggedIn = false` y `isBlocked = true`, respondí correctamente **`Por favor inicia sesión`**.
- **Cómo llegué a la conclusión:**
  - Con la analogía de las **dos puertas** (puerta de la calle → puerta de mi cuarto): si la de afuera falla (`false`), ni siquiera revisa la de adentro.
- **Regla final:**
  - Evitar apilar más de 2 `if` uno dentro de otro; cuando se pueda, unir condiciones con `&&`.

---

## 2. Operadores Lógicos (`&&`, `||`), Paréntesis y Rangos

**Archivo:** `progra-101/sections/if-else-grades.ts`

### 2.1. `&&` (Y) vs `||` (O)

- **Mi respuesta inicial:**
  - En el ejemplo de entrar a casa con llave O puerta abierta, respondí **`&&`** pensando: *"necesito la llave para abrir la puerta"*.
  - En la revancha del inicio de sesión (correo + contraseña), respondí correctamente **`&&`**.
- **Cómo llegué a la conclusión:**
  - Vi que `hasKey && isDoorOpen` exigiría tener llave **y además** que la puerta ya estuviera abierta (me dejaría afuera con mi propia llave).
- **Regla final:**
  - **`&&` (Y)** = estricto (todo debe ser `true`).
  - **`||` (O)** = flexible (con una sola opción `true` basta).

### 2.2. Prioridad de operadores y paréntesis

- **Mi respuesta inicial:**
  - Propuse un caso real de login y escribí: `if (isValidEmail || isValidUser && isValidPass)`.
  - En el Mini-Test #1 me faltó abrir un paréntesis: `if (hasTicket || isVip) && age >= 18)`.
- **Dónde estuvo el fallo:**
  - `&&` se evalúa **antes** que `||`. Sin paréntesis, un correo válido dejaba entrar incluso con contraseña falsa (bug real de seguridad).
- **Cómo llegué a la conclusión:**
  - Lo comparé con matemáticas (primero lo que está entre paréntesis) y en el Mini-Test #2 ya respondí correctamente **C**:

```ts
if ((isStudent || isSenior) && total > 20) {
  console.log('Descuento aplicado');
}
```

- **Regla final:**
  - Al mezclar `||` y `&&`, siempre agrupo con paréntesis y cuento que abran y cierren los mismos `(` y `)`.

### 2.3. Validación de rangos (*Fail-Fast*)

- **Mis dudas iniciales:**
  - Pensé que `studentNote < 0 && studentNote > 100` *"podía funcionar aunque no fuera lo correcto"*.
  - Con `studentNote = 85`, dudé pensando que recibir `false` en la alarma era algo malo.
- **Cómo llegué a la conclusión:**
  - Probé sustituir `150` paso a paso (`150 < 0` → `false`, `150 > 100` → `true`) y entendí que ningún número puede ser `< 0` y `> 100` a la vez.
  - En una alarma de error, recibir `false` significa **"NO es inválida"** (buena noticia → pasa a calcular la nota).
- **Regla final:**
  - **Dentro** del rango (`0` a `100`): `studentNote >= 0 && studentNote <= 100`.
  - **Fuera** del rango (alarma de error): `studentNote < 0 || studentNote > 100`.

### 2.4. Condiciones en un solo `boolean`

- **Mi duda / error:**
  - Escribí `if (isTired === true || isTired === false)` y TypeScript marcó `ts(2367)`.
- **Cómo llegué a la conclusión:**
  - Como un `boolean` siempre es `true` o `false`, esa línea siempre daba `true` y dejaba muerto el `else`.
- **Regla final:**
  - Para un solo booleano basta con `if (isTired)` o `if (!isTired)`.

---

## 3. Operador `!` (Negación)

**Archivo:** `progra-101/sections/if-else.ts`

- **Lo que más me costó y mis respuestas:**
  - En el Mini-Test #3 (`isBlocked = false`, `if (!isBlocked)`), respondí **`Cuenta bloqueada`**.
  - En la micro-revancha (`isMuted = false`, `if (!isMuted)`), respondí **B (`Sonido silenciado`)** diciendo: *"está muteado = falso, pero al intercambiar el `!`, está muteado = sí"*.
  - Reconocí con honestidad: *"todavía no comprendo bien, disculpa"*.
- **Dónde estuvo el enredo:**
  - Creía que `!` cambiaba el significado de la variable (`isMuted`), en lugar de simplemente leer la condición como una frase negativa.
- **Cómo llegué a la conclusión:**
  - Dejé de pensar en "voltear" y pasé a traducirlo directo al español: **`if` = "Si"**, **`!` = "NO"**.
  - En `if (!isHungry)` con `isHungry = false` (*NO tengo hambre*), respondí al instante **`No comer todavía`**.
  - Luego resolví **3 / 3** en los niveles progresivos (Fácil: `Busca la llave`, Medio: `Ver la clase`, Difícil: `Quedarse en casa porque estoy enfermo`).
  - Finalmente escribí mi propio código desde cero (corrigiendo solo el typo `booleana` → `boolean`):

```ts
let isStoreClosed: boolean = false;

if (!isStoreClosed) {
  console.log('Puedes entrar a comprar');
} else {
  console.log('Vuelve mañana');
}
```

- **Regla final:**
  - Leer `if (!variable)` directamente en español: **"Si NO [variable]..."**.

---

## 4. `switch`, `break` y cuándo usar `switch` vs `if`

**Archivo:** `progra-101/sections/switch.ts`

### 4.1. Olvidar el `break;` (*fall-through*)

- **Mi respuesta inicial:**
  - En el primer mini-test pensé que quitar `break;` daría **error rojo**, aunque intuía que seguiría corriendo.
  - En el Mini-Test #1 llamé al fallo *"caso de borde"* y olvidé mencionar que imprimía también el siguiente `case`.
- **Cómo llegué a la conclusión:**
  - Quité el `break;` a propósito en mi semáforo y vi en consola que imprimió `Verde` y también `Color de semáforo inválido`.
  - En el Mini-Test #2 ya respondí perfecto: *"imprime case 2 y case 3, y frena en el `break` del case 3"*.
- **Regla final:**
  - Sin `break;` no hay error rojo; ocurre **fall-through** (sigue ejecutando los casos de abajo hasta topar con un `break;`).

### 4.2. Criterio: ¿`switch` o `if / else`?

- **Mi respuesta inicial:**
  - En el Mini-Test #3 (cobrar envío por rangos de peso: `< 2 kg`, `2 a 10 kg`, `> 10 kg`), elegí **`switch`**.
- **Cómo llegué a la conclusión:**
  - Entendí que un peso puede ser `2.3 kg` o `9.8 kg` (infinitos valores decimales) y `switch` solo compara valores exactos.
  - En la revancha acerté **2 / 2**: `switch` para meses exactos (`1, 2, 3...`) e `if / else` para rangos de edad.
- **Regla final:**
  - **Rangos** (`<`, `>`, `>=`, *"entre X y Y"*) → **`if / else if / else`**.
  - **Valores exactos fijos** (`'green'`, `'lunes'`, `1`, `2`) → **`switch`**.

---

## 5. Clean Code, SRP y Herramientas del Entorno

- **Magic Numbers → Nombres con intención:**
  - Refactoricé el semáforo de `1, 2, 3` a `'green'`, `'yellow'`, `'red'` para que el código se lea solo.
- **SRP (Responsabilidad Única):**
  - Separé `control-structure.ts` en 3 archivos limpios (`if-else.ts`, `if-else-grades.ts`, `switch.ts`) sin bloques grandes comentados.
- **DRY (No repetirse):**
  - En `if-else-grades.ts` declaré `let gradeLetter: string;` para usar un único `console.log` al final.
- **Better Comments sin saturar:**
  - Micro-notas de 1 línea en los `.ts` (`// *`, `// !`, `// ?`, `// TODO:`) y explicaciones completas aquí en `LEARNING_LOG.md`.
- **Terminal y Git:**
  - `npx ts-node archivo.ts` (correr 1 vez) · `npx nodemon archivo.ts` (modo watch).
  - Flujo Casa ↔ Trabajo: `git pull` al empezar → `git add .` → `git commit` → `git push` al terminar.
  - Pausé las sugerencias fantasma de IA para entrenar mi propia lógica sin distracciones.

---

## 6. Evolución en Mini-Tests

- **Mini-Test #1 (`1.3 / 3`):**
  - Detecté confusiones en `if / else if`, paréntesis balanceados y *fall-through*.
- **Mini-Test #2 — Revancha (`3 / 3`):**
  - Dominados `if / else if`, `((a || b) && c)` y `break;` en `switch`.
- **Mini-Test #3 — Jefe Final + Revancha `!` (`3 / 3` en niveles de `!`):**
  - Aclaré `if` separados, `if` anidados, criterio `switch` vs `if` y superé mi mayor bloqueo del día (operador `!`).

---

## Próximo Paso

- **Repaso de 2 minutos:** leer mis apuntes del cuaderno sobre `else if`, paréntesis, `break;` y lectura en español de `!`.
- **Siguiente tema:** Sección 3 — **Ciclos / Bucles (`while`, `do-while`, `for`)**.

---

## Sesión 3 — Sección 3: Ciclos (`while`, `do while`, `for`) y Mini-Cajero

**Fecha:** 2026-12-22  
**Archivos practicados:** `progra-101/sections/cycle-do-while.ts`, `progra-101/sections/cycle-for.ts`, `progra-101/sections/cycle-homework.ts`

### Qué aprendí
- **Diferencia real entre `while` y `do while`:**
  - `while` → **Miro primero, actúo después** (0 o más vueltas).
  - `do while` → **Actúo primero, miro después** (al menos 1 vuelta obligatoria).
- **Diferencia exacta entre `>` y `>=`:** Un número nunca es mayor a sí mismo (`300 > 300` es `false`); para aceptar el empate exacto se necesita `>=` (`300 >= 300` es `true`).
- **Bloques LEGO:** Dentro de un `else { ... }` se puede abrir un `while`, y dentro de un `while` o `do while` se puede usar `if / else`.
- **Cuándo elegir `while` vs `do while`:** Si para proteger un `do while` hay que repetir la misma condición en un `if` adentro, es señal de que el problema queda más limpio (KISS + DRY) con un `while`.
- **Ciclo `for` y `break`:** Ideal cuando se conoce el número exacto de repeticiones (`cycle-for.ts`).

### En qué acerté
- **Experimento `battery` (3 vs 0):** Identifiqué exactamente que con `0`, `while` no imprime nada y `do while` imprime 1 vez.
- **Mini-Cajero con `while`:** Probé el caso borde `300` vs `300` por mi cuenta y deduje matemáticamente por qué hacía falta `>=`.
- **Protección con `if` en `do while` y traza del `else { while }`:** Con `accountBank = 1000` y `withdrawal = 300`, predije exacto que entra al `else`, gira 3 veces y deja saldo final `100`.
- **Ciclo `for` con `break` (`cycle-for.ts`):** Implementado limpiamente del 1 al 10 deteniéndose en `i === 5`.

### En qué fallé y la lógica del porqué
1. **Bug del saldo negativo (`-200`) en `do while` con `accountBank = 100`:**
   - *Por qué ocurrió:* `do while` restaba `300` antes de verificar si alcanzaba el saldo. Al intentar protegerlo con `if`, inicialmente dejé `accountBank -= withdrawal` **fuera** de las llaves `{ }` del `if`.
2. **Código inalcanzable (`if (withdrawal > accountBank)` dentro de `while (accountBank >= withdrawal)`):**
   - *Por qué ocurrió:* Si el `while` exige `accountBank >= withdrawal` para entrar, adentro es imposible que al mismo tiempo `withdrawal > accountBank` sea `true`. Solución: mover la validación *Fail-Fast* **antes** del `while` con `if / else`.
3. **Tarea de tabla de multiplicar (`cycle-homework.ts` — pendiente de corregir en próxima sesión):**
   - *Error:* Usé `base` como contador del `for` (cambiando el `10` a `11, 12... 50`) y faltó multiplicar `base * i`. Quedaron comentarios guía en el archivo para corregirlo en la siguiente sesión.

### Cómo me auxilié para comprenderlo
- **Analogías cotidianas:** Frasco de galletas / jalar la puerta antes vs después de leer "CERRADO" (`do while` vs `while`), compra de RD$300 en el colmado (`>` vs `>=`), caja fuerte detrás del guardia (llaves `{ }` del `if`).
- **Laboratorio de errores:** Provocar `-200` en consola y cambiar `>=` por `>` a propósito para ver el comportamiento real.
