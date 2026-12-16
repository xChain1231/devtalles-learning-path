# Learning Log — Bitácora de Aprendizaje (DevTalles)

Registro estructurado de mi progreso en **Programación para principiantes - Primeros pasos** (`progra-101/`): qué aprendí, qué errores reales cometí, por qué ocurrían, cómo los corregí y qué analogías me ayudaron a dominarlos.

---

## Sesión 1 — Sección 3: Estructuras de Control (Decisiones)

**Fecha:** 2026-12-15  
**Archivo practicado:** `progra-101/sections/control-structure.ts`

### Qué aprendí
- Estructuras condicionales `if`, `else`, `else if` y `switch` para controlar el flujo de un programa.
- Operadores de comparación (`===`, `!==`, `>=`, `<=`, `>`, `<`) y operadores lógicos (`&&`, `||`, `!`).
- Prioridad de operadores: `&&` se evalúa antes que `||`, por lo que al combinarlos se deben usar **paréntesis explícitos**.
- Principio de **Clean Code**: evitar *Magic Numbers* (números mágicos como `1, 2, 3`) usando nombres que revelan intención (`'green'`, `'yellow'`, `'red'`).

### En qué fallé y la lógica del porqué
1. **Voltear comparaciones al leerlas mentalmente (`grade >= 60` con `grade = 95`):**
   - *Error:* Pensé `60 >= 95` (`false`) en lugar de sustituir la variable en su sitio (`95 >= 60`, que es `true`).
   - *Por qué importa:* En una cascada `if / else if` con `>=`, si el número más bajo está arriba, la condición se cumple antes de llegar al rango más alto.
2. **Olvidar `break;` en `switch` (experimento en laboratorio de errores):**
   - *Error:* Pensé que TypeScript daría error rojo, pero el programa corrió y ejecutó también el bloque `default`.
   - *Por qué ocurre:* Es un **error silencioso** (*fall-through*): sin `break`, la ejecución sigue cayendo al siguiente `case`.
3. **Condición tautológica en booleanos (`isTired === true || isTired === false`):**
   - *Error:* TypeScript marcó `ts(2367)` y además el `else` nunca se podía ejecutar porque un `boolean` siempre es `true` o `false`.
4. **Confundir `&&` vs `||` y omitir paréntesis al combinarlos:**
   - *Error:* Escribí `isValidEmail || isValidUser && isValidPass` sin paréntesis.
   - *Por qué es crítico:* Como `&&` tiene mayor prioridad que `||`, eso dejaba acceder con solo un email válido aunque la contraseña fuera falsa (bug real de seguridad).

### Qué mejoré
- Renombré mi archivo siguiendo una convención consistente en minúsculas (`control-structure.ts`).
- Refactoricé el semáforo de números mágicos (`1`, `2`, `3`) a texto descriptivo (`'green'`, `'yellow'`, `'red'`).
- Aprendí a simplificar booleanos (`if (isTired)`), usar `break` en cada `case`, y agrupar condiciones compuestas con paréntesis: `(isValidEmail || isValidUser) && isValidPass`.

### Cómo me auxilié para comprenderlo
- **Analogías cotidianas:**
  - *Dinero en el bolsillo* (`money >= 80` con `50` → `50 >= 80` → no me alcanza → `false`) para leer comparaciones de izquierda a derecha sin voltearlas.
  - *Portero de cine* (`if / else`) y *máquina expendedora* (`switch`).
  - `&&` = estricto (todo debe cumplirse) vs `||` = flexible (con una basta).
- **Laboratorio de errores:** Provocar el error del `break` en consola para ver el comportamiento real en lugar de solo leer teoría.
- **Cuaderno de apuntes:** Anoté las 6 reglas clave de Decisiones para repaso rápido.


---

## Sesión 2 — Sección 3: Refuerzo de Lógica (`&&` vs `||`), Casos Borde y Terminal Node/TS

**Fecha:** 2026-12-16  
**Archivo practicado:** `progra-101/sections/control-structure.ts`

### Qué aprendí
- **Ejecución de archivos `.ts` en terminal:** Fórmula de 3 piezas (`npx` + herramienta + archivo):
  - `npx ts-node .\archivo.ts` → ejecuta TypeScript 1 sola vez.
  - `npx nodemon .\archivo.ts` (o `npm run watch ...`) → vigila y re-ejecuta automáticamente al guardar.
  - Diferencia entre `npm run` (atajos de `"scripts"` en `package.json`) y `npx` (ejecutar herramientas de `node_modules` directo).
- **Validación de casos borde (*Fail-Fast*):** Validar entradas imposibles (`studentNote < 0 || studentNote > 100`) antes de evaluar la cascada `if / else if`.
- **Regla de oro para rangos con `&&` y `||`:**
  - *Dentro* de un rango válido (`0` a `100`): **`&&`** (`studentNote >= 0 && studentNote <= 100`).
  - *Fuera* de un rango válido (alarma de error): **`||`** (`studentNote < 0 || studentNote > 100`).
- **Sincronización Git Casa ↔ Trabajo:** Flujo con `git pull` al empezar y `git add .` → `git commit` → `git push` al terminar (con `http.sslBackend = schannel` en Windows).

### En qué acerté
- **Ejemplo 1 completo (`A`, `B`, `C`, `D`, `F`)** con el orden de cascada correcto de mayor a menor.
- **Ejemplo 2 aplicando DRY:** Declarar `let gradeLetter: string;` para asignar la letra dentro de los `if` y usar un solo `console.log` al final, agregando además la validación `if (studentNote < 0 || studentNote > 100)`.
- **Evaluación paso a paso con `studentNote = 150`:** Resolví correctamente cada lado (`150 < 0` → `false`, `150 > 100` → `true`) y justifiqué exactamente por qué `&&` daba `false` y `||` daba `true`.

### En qué fallé y la lógica del porqué
1. **Errores de terminal (`tsx .\control-structure.ts` y `npx .\control-structure.ts`):**
   - *Por qué ocurrió:* `tsx` no estaba instalado en `package.json` (el proyecto usa `ts-node`), y con `npx` faltó indicar la herramienta intermedia (`ts-node` o `nodemon`).
2. **Pensar que `studentNote < 0 && studentNote > 100` "podía funcionar aunque no fuera lo correcto":**
   - *Por qué es falso:* Es matemáticamente imposible que un número sea menor que `0` **y al mismo tiempo** mayor que `100`. Con `&&`, ese `if` siempre da `false` (código muerto).
3. **Confundir `false` en una alarma de error con "nota mala" (`studentNote = 85` en `85 < 0 || 85 > 100`):**
   - *Por qué ocurrió:* `false || false` siempre da `false`. En una validación de error (`"¿es nota inválida?"`), recibir **`false` (NO)** es buena noticia: significa que NO suena la alarma y pasa al `else if` para calcular la nota **`B`**.
4. **Comentario sin cerrar (`/*` en vez de `*/` en línea 39 de `control-structure.ts`):**
   - *Corregido:* Cerrado correctamente con `*/`.

### Cómo me auxilié para comprenderlo
- **Método mecánico de 3 pasos para lógica:** (1) Sustituir la variable por un número real → (2) Evaluar izquierda y derecha por separado → (3) Aplicar el guardia (`&&` estricto de 2 llaves vs `||` flexible de 2 puertas).
- **Analogía de la alarma de error:** `false` no significa "malo", solo significa "NO" a la pregunta exacta que hace el `if`.
