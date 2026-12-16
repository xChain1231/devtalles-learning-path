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

