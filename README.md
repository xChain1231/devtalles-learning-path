# Ruta DevTalles — Programación para Principiantes

Bienvenido a tu espacio de práctica y aprendizaje. Aquí avanzamos **paso a paso**: tu carpeta `progra-101/sections/` crece solo con el código que **tú mismo comprendes y escribes**.

---

## Cómo ejecutar tu código en `progra-101/`

```bash
cd progra-101
npm run dev        # Ejecuta app.ts una sola vez
npm run dev:watch  # Re-ejecuta automáticamente cada vez que guardas
```

---

## Mapa de Progreso y Retos de Investigación

Marca cada casilla cuando domines la sección, pases el mini-test/examen y entiendas su **Puente a Clean Architecture**:

- [x] **Sección 1:** Introducción e instalación del entorno
- [x] **Sección 2:** Primeros pasos en lógica, `"Hola Mundo"` y primera función (`sections/section-2.ts`)
- [ ] **Sección 3:** Tipos de datos y flujo de control _(← Vas aquí: **Estructuras de control - Decisiones**)_
  - _Investigación rápida:_ ¿Cuál es la diferencia real entre `==` y `===` en JavaScript/TypeScript? ¿Por qué `===` evita errores silenciosos?
  - _Reto Clean Code:_ Reescribir un `if / else` anidado usando _Guard Clauses_.
- [ ] **Sección 4:** Funciones y arreglos
  - _Investigación rápida:_ ¿Qué es una **función pura** y por qué separar el cálculo del `console.log` es la semilla de Clean Architecture?
- [ ] **Sección 5:** Objetos y Clases
  - _Investigación rápida:_ ¿Para qué sirve `private` dentro de una clase y cómo protege las reglas de un objeto?
- [ ] **Sección 6:** Ejercicios de programación — Lógica (libras→kg, km→millas, triángulo, mayor, pares/impares, tablas, filtros)
  - _Tarea de repaso:_ Elegir 2 ejercicios ya resueltos y comparar tu primera versión con una versión refactorizada más legible.
- [ ] **Sección 7:** Creación del Juego del Ahorcado en React
  - _Reto Clean Architecture:_ Separar toda la lógica del juego (validar letra, contar fallos, ganar/perder) en funciones puras 100% independientes de React.
- [ ] **Sección 8:** Despliegue en la nube y cierre del curso

---

## Repaso General del Curso (Al Finalizar)

Cuando completes las 8 secciones, usa este checklist como autoevaluación final (puedes pedirme el **Examen Final Integrador**):

1. Explicar con tus propias palabras (y una analogía cotidiana) qué es una variable, una condición, un ciclo, una función, un arreglo y una clase.
2. Leer un error de consola en TypeScript/Node y deducir **por qué** ocurrió antes de tocar el código.
3. Explicar con un ejemplo propio qué significa la **Regla de Dependencia** de Clean Architecture.
4. Haber desplegado tu juego del ahorcado y explicar cómo fluye una jugada de principio a fin.

---

## Estructura del Workspace

- `progra-101/` — Tu cuaderno de código vivo del curso (se llena paso a paso contigo).
- `LEARNING_LOG.md` — Bitácora de aprendizaje (qué aprendí, errores reales, mejoras y analogías).
- `AGENTS.md` — Reglas del entorno de aprendizaje, honestidad técnica y guía Antigravity.
- `.agents/skills/devtalles-mentor/` — Skill de enseñanza adaptativa, exámenes, laboratorio de errores y temario.
- `.agents/skills/engineering-principles/` — Referencia de principios SOLID, KISS, DRY y leyes de ingeniería.
