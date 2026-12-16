---
name: engineering-principles
description: >-
  Usa esta skill cuando necesites consultar principios SOLID extendidos, leyes de sistemas complejos, cohesión/acoplamiento, Clean Architecture o filosofía de reducción de complejidad (KISS, DRY, YAGNI, SRP) al diseñar, refactorizar o explicar el porqué técnico de una buena práctica. No usar para ejercicios introductorios triviales donde el estudiante apenas aprende sintaxis básica.
---

# Manifiesto Canónico de Principios de Ingeniería y Arquitectura

Referencia autoritativa de leyes fundamentales de la ciencia de la computación, principios SOLID y filosofías de diseño limpio para los proyectos y rutas de aprendizaje de **DevTalles**.

---

## 1. Principios de Diseño, POO y Componentes (SOLID Extendido)

1. **S — Responsabilidad Única (SRP):** Un módulo, clase o función debe tener una sola razón para cambiar.
2. **O — Abierto/Cerrado (OCP):** Entidades abiertas a la extensión, pero cerradas a la modificación de su código probado.
3. **L — Sustitución de Liskov (LSP):** Los subtipos deben poder sustituir a sus tipos base sin romper el comportamiento esperado.
4. **I — Segregación de Interfaces (ISP):** Interfaces específicas para cada cliente; nadie debe depender de métodos o propiedades que no usa.
5. **D — Inversión de Dependencias (DIP):** Los módulos de alto nivel (lógica de negocio) no deben depender de detalles de bajo nivel (UI, consola, base de datos); ambos deben depender de abstracciones.
6. **Inversión de Control (IoC):** Delegar el flujo de control a un contenedor o framework en lugar de acoplar todo imperativamente.
7. **Composición sobre Herencia (FCoI):** Preferir relaciones *"tiene un"* frente a *"es un"*, combinando piezas pequeñas y claras.
8. **Ley de Demeter (LoD — Menor Conocimiento):** Habla solo con tus colaboradores directos; evita cadenas largas como `a.b.c.d`.
9. **CQS (Separación de Comandos y Consultas):** Una función modifica estado o devuelve un valor, pero no mezcla ambos sin necesidad.
10. **Diseño por Contrato (DbC):** Precondiciones, postcondiciones e invariantes explícitas (tipos estrictos en TypeScript y validaciones claras).
11. **Principio de la Menor Sorpresa (POLA):** El código debe comportarse de la manera más intuitiva posible para quien lo lee.
12. **Encapsula lo que cambia:** Aísla las partes volátiles (interfaz, librerías externas, formatos) de las reglas estables (lógica central).

---

## 2. Leyes Empíricas y Teoremas de Sistemas Complejos

1. **Ley de Gall:** *Un sistema complejo que funciona siempre evoluciona a partir de un sistema simple que funcionaba.* Nunca empieces con sobreingeniería.
2. **Ley de Postel (Principio de Robustez):** Sé estricto en lo que emites y tolerante/seguro en lo que validas al recibir datos externos.
3. **Ley de Hyrum:** Con suficientes usuarios, cualquier comportamiento observable de una interfaz termina convirtiéndose en dependencia.
4. **Ley de Lehman:** El software vivo debe adaptarse y mantenerse continuamente o pierde utilidad.
5. **Ley de Wirth:** El software tiende a volverse más lento más rápido de lo que mejora el hardware si se acumula complejidad innecesaria.
6. **Ley de Conway:** La arquitectura de un sistema suele reflejar la estructura de comunicación del equipo que lo construye.
7. **Ley de Goodhart:** Cuando una métrica se convierte en el objetivo, deja de ser una buena métrica.

---

## 3. Filosofías de Desarrollo y Reducción de Complejidad

1. **KISS (Keep It Simple, Stupid):** Prioriza la simplicidad y claridad sobre cualquier abstracción innecesaria.
2. **DRY (Don't Repeat Yourself):** Cada regla o conocimiento del negocio debe tener una única fuente de verdad.
3. **WET (Write Everything Twice):** Acepta una duplicación pequeña antes de crear una abstracción prematura equivocada.
4. **YAGNI (You Ain't Gonna Need It):** No programes capas, banderas ni funciones "por si acaso". Solo lo que el problema actual requiere.
5. **Regla del Boy Scout:** Deja siempre el código un poco más limpio y legible de como lo encontraste.
6. **Optimización Prematura (Knuth):** Haz que funcione y sea claro primero; optimiza solo cuando haya un cuello de botella real y medido.

---

## 4. Cohesión, Acoplamiento y Datos

1. **Alta Cohesión / Bajo Acoplamiento:** Agrupa lo que cambia junto (CCP) y evita dependencias circulares (ADP).
2. **SSOT (Single Source of Truth):** Mantén una sola fuente autoritativa para cada dato o estado.
3. **Inmutabilidad:** Preferir transformar datos creando nuevos valores en lugar de mutar estado compartido de forma impredecible.
4. **Fail-Fast:** Detectar errores lo más temprano posible (en compilación con TypeScript o al inicio de una función con *Guard Clauses*).

