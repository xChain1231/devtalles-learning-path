# Puente Progresivo a Clean Architecture (Fuentes Oficiales)

Este documento guía cómo conectar el aprendizaje práctico de **Programación para principiantes** (Fernando Herrera / DevTalles) con **Clean Code** y **Clean Architecture** **sin caer en sobreingeniería prematura**.

---

## 1. Fuentes Oficiales de Referencia

1. **The Clean Architecture (Robert C. Martin — Uncle Bob):**
   `https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html`
2. **Microsoft Architecture Guide — Common Web Application Architectures:**
   `https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures`
3. **Refactoring.Guru (Clean Code, SOLID y Patrones):**
   `https://refactoring.guru/`
4. **MDN Web Docs (JavaScript) & TypeScript Handbook:**
   `https://developer.mozilla.org/es/docs/Web/JavaScript` | `https://www.typescriptlang.org/docs/`

---

## 2. La Idea Central de Clean Architecture (En Lenguaje Cotidiano)

Imagina una **cebolla con capas concéntricas** (o una casa donde los cimientos no dependen del color de la pintura):

- **Centro (Dominio / Entidades y Reglas de Negocio):** Las reglas puras que definen tu problema (ej. cómo se calcula una nota, cómo se gana o pierde en el juego del ahorcado). No saben nada de React, ni de la consola, ni de bases de datos.
- **Capa intermedia (Casos de Uso / Aplicación):** Acciones concretas del sistema (ej. *"Intentar una letra"*, *"Reiniciar partida"*).
- **Capas externas (Interfaz / Frameworks / Base de datos / Consola):** Detalles intercambiables (React, terminal `console.log`, navegador, base de datos).

### La Regla de Dependencia (The Dependency Rule)
> **Las dependencias del código fuente solo pueden apuntar hacia adentro.**

- La interfaz (afuera) puede llamar a la lógica del juego (adentro).
- La lógica del juego (adentro) **nunca** debe depender de React ni de `console.log` (afuera).
- **Beneficios reales:** Alta facilidad para probar (testability), independencia de frameworks y facilidad de mantenimiento.

---

## 3. Cuándo SÍ y Cuándo NO Aplicarla

- **NO aplicar capas completas** (`domain/`, `application/`, `infrastructure/`, interfaces e inyección de dependencias) en scripts educativos de 10–30 líneas. Eso viola **KISS**, **YAGNI** y la **Ley de Gall**.
- **SÍ aplicar sus principios fundacionales de forma progresiva** al cerrar cada sección del curso:

| Sección del Curso | Principio de Clean Code / Clean Architecture | Por qué es la mejor práctica |
| :--- | :--- | :--- |
| **Sección 2** (Secuencia y primeras funciones) | **Nombres con intención y funciones pequeñas** | El código se lee 10 veces más de lo que se escribe; un nombre claro evita comentarios innecesarios. |
| **Sección 3** (Tipos de datos, decisiones y ciclos) | **Programación Estructurada + Guard Clauses** | Es el primer paradigma del libro *Clean Architecture*. Evitar `if` profundamente anidados reduce bugs lógicos y hace obvio el flujo feliz. |
| **Sección 4** (Funciones y arreglos) | **SRP y Funciones Puras** (separar cálculo de `console.log`) | **Semilla directa de Clean Architecture:** si una función calcula y retorna en lugar de imprimir directamente, puedes reutilizarla en consola, web o móvil y probarla fácilmente. |
| **Sección 5** (Objetos y Clases) | **Entidades, Encapsulación y SOLID básico** | Las clases representan *Entidades* del centro de Clean Architecture: protegen sus datos (`private`) para que nadie deje un objeto en un estado inválido. |
| **Sección 6** (Ejercicios de lógica) | **Refactorización comparativa y Fail-Fast** | Primero hacer que funcione, luego limpiar (Regla del Boy Scout): validar entradas al inicio y aislar lógica pura. |
| **Sección 7** (Juego del Ahorcado en React) | **Clean Architecture Real (Regla de Dependencia)** | Separar el motor puro del juego (`game-logic.ts`, 0% React) de los componentes visuales (`App.tsx`). Si mañana cambias React por consola, la lógica central no cambia ni una línea. |
| **Sección 8** (Despliegue y siguientes pasos) | **Mapa hacia arquitectura profesional** | Comprender cómo evolucionar hacia Inversión de Dependencias (DIP), repositorios y testing automatizado en cursos posteriores de DevTalles. |

