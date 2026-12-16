# Temario Oficial — Programación para principiantes (DevTalles)

- **Curso:** Programación para principiantes - Primeros pasos (Fernando Herrera / DevTalles)
- **URL oficial:** `https://cursos.devtalles.com/courses/programacion-para-principiantes`
- **Estructura general:** 8 secciones, ~99 lecciones, ~8 horas totales (30% teoría / 70% práctica).
- **Entorno práctico local:** `progra-101/` (TypeScript + `ts-node` + `nodemon`).
- **Regla de oro del cuaderno:** No pre-crear archivos en `progra-101/sections/`. Se crean paso a paso conforme el estudiante avanza.

---

## Estado Actual del Estudiante

- **Secciones completadas:** Sección 1 y Sección 2 (`progra-101/app.ts`, `progra-101/sections/section-2.ts`).
- **Punto exacto actual:** **Sección 3 — Tipos de datos y flujo de control → `Estructuras de control - Decisiones`**.

---

## Mapa Completo de las 8 Secciones

### Sección 1: Introducción al curso
- Presentación del curso, objetivos y metodología (30% teoría / 70% práctica).
- Cómo realizar preguntas y comunidad de DevTalles.
- Instalaciones requeridas y configuración del entorno de trabajo (editor, Node.js, TypeScript).

### Sección 2: Primeros pasos en lógica y corriendo nuestro primer programa
- Introducción a los lenguajes de programación y cómo piensa una computadora.
- Lógica básica para resolver problemas paso a paso.
- Primer programa: `"Hola Mundo"` (`progra-101/app.ts`).
- Configuración de la aplicación de Node con TypeScript (`package.json`, `ts-node`, `nodemon`).
- Programación secuencial (ejecución línea por línea).
- Breve introducción a funciones y manejo de errores comunes (`printLineNumber()` en `sections/section-2.ts`).

### Sección 3: Tipos de datos y flujo de control *(← EN CURSO)*
- Reglas para nombrar variables y constantes (`let`, `const`, camelCase, nombres con intención).
- Tipos de datos primitivos: `string`, `number`, `boolean` y operaciones básicas.
- **Estructuras de control — Decisiones:**
  - `if`, `else`, `else if`.
  - Operadores de comparación (`===`, `!==`, `>`, `<`, `>=`, `<=`) y operadores lógicos (`&&`, `||`, `!`).
  - Estructura `switch`.
- **Estructuras de control — Ciclos (Bucles):**
  - `while` y `do-while`.
  - `for` (control por contador e iteración).
- Ejercicios prácticos de decisiones y ciclos (notas/calificaciones, gasolina, tablas de multiplicar).

### Sección 4: Funciones y arreglos
- Definición, invocación, parámetros, argumentos y valor de retorno (`return`).
- División del código en múltiples archivos y módulos (`export` / `import`).
- Arreglos (`arrays`): creación, índices (base 0), longitud (`.length`) y recorrido con ciclos.
- Ejercicios prácticos combinando funciones, ciclos y arreglos (ej. salarios, flores, tabla de multiplicar modularizada).

### Sección 5: Objetos y Clases
- Objetos literales en JavaScript / TypeScript (propiedades clave-valor).
- Arreglos de objetos e interfaces básicas.
- Clases: moldes para crear instancias (`new`), propiedades y `constructor`.
- Métodos de clase y uso de `this`.
- Niveles de acceso (`public`, `private`, `readonly`) y encapsulación básica.

### Sección 6: Ejercicios de programación — Lógica
Bloque intensivo de retos algorítmicos para consolidar el pensamiento lógico:
1. Conversión de libras a kilogramos.
2. Conversión de kilómetros a millas.
3. Cálculo del área de un triángulo rectángulo.
4. Encontrar el número mayor de un arreglo.
5. Determinar si números de un arreglo son pares o impares.
6. Impresión de tabla de multiplicar / matriz de números.
7. Función `max(a, b, c)` sin usar `Math.max`.
8. Encontrar el nombre más largo en un arreglo de strings.
9. Filtrar nombres que comiencen con una letra específica.

### Sección 7: Creación de un juego de ahorcado — React
- Creación y estructura inicial de una aplicación web en React + TypeScript.
- Manejo de recursos gráficos (imágenes del ahorcado según intentos fallidos).
- Lógica del juego: palabra oculta, validación de letras, contador de intentos, condición de victoria y derrota, botón de nuevo juego.
- **Aplicación real de Clean Architecture:** Separar la lógica pura del juego (independiente de React) de los componentes visuales.

### Sección 8: Fin del curso y siguientes pasos
- Despliegue del proyecto web en la nube.
- Cierre del curso y orientación sobre rutas siguientes en DevTalles (JavaScript moderno, TypeScript a profundidad, React, Node.js, Bases de Datos, etc.).

