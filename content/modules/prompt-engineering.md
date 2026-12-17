# Prompt engineering con GitHub Copilot

Basado en el módulo oficial **[Introduction to prompt engineering with GitHub Copilot](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/)** (GitHub Copilot Fundamentals, parte 1). Es el dominio **Apply prompt engineering and context crafting (10–15%)**. Las unidades sobre flujo de datos y LLMs están en el módulo **Datos y arquitectura**.

Objetivos del módulo oficial:

- escribir prompts eficaces;
- entender la relación entre prompts y respuestas, incluidas buenas prácticas como el *role prompting* y la gestión del historial del chat;
- entender cómo procesa Copilot los prompts.

## Qué es el prompt engineering

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/2-prompt-engineering-foundations-best-practices)

Learn lo define como **redactar instrucciones claras** para que Copilot genere código **sintáctica, funcional y contextualmente correcto**.

## Las 4 S

| S | Definición de Learn |
|---|---|
| **Single** | Centra el prompt en **una tarea o pregunta bien definida** |
| **Specific** | Instrucciones **explícitas y detalladas** |
| **Short** | **Conciso** sin perder especificidad |
| **Surround** | **Nombres de archivo descriptivos** y **archivos relacionados abiertos** para dar contexto |

## Buenas prácticas

| Práctica | Detalle de Learn |
|---|---|
| **Claridad suficiente** (Single + Specific) | *"Write a Python function to filter and return even numbers from a given list."* |
| **Contexto con detalles** (Surround) | Comentarios al principio del código; Copilot usa también las **pestañas abiertas**. Detallar por pasos manteniéndolo corto |
| **Ejemplos** | Aclaran requisitos y patrones: mejores primeras sugerencias y menos revisiones. Útil en *boilerplate*, plantillas de tests e implementaciones repetitivas |
| **Assert and iterate** | La primera respuesta puede no estar lista para producción. **Borra la sugerencia, añade detalles y ejemplos al comentario y vuelve a pedir**, en lugar de empezar de cero |

## Zero-shot, one-shot y few-shot

| Técnica | Qué es | Cuándo |
|---|---|---|
| **Zero-shot** | **Sin ejemplos**: solo el entrenamiento base | Patrones comunes y funcionalidad estándar (por ejemplo, convertir Celsius a Fahrenheit a partir de un comentario) |
| **One-shot** | **Un ejemplo** que marca tus patrones y convenciones | Consistencia en el código: das una función y pides otra similar |
| **Few-shot** | **Varios ejemplos**: equilibra la imprevisibilidad de zero-shot | Implementaciones sofisticadas con varios escenarios y casos límite (por ejemplo, un saludo según la hora del día) |

## Encadenar prompts y gestionar el historial

- Para funciones de varios pasos, las conversaciones largas **se apoyan en el contexto anterior**. Por ejemplo:
  1. *create a user authentication function*;
  2. *add error handling*;
  3. *add unit tests*;
  4. *add JSDoc*;
  5. *optimize*.
- Pero **los historiales largos son menos eficientes y cuestan más**: consumen más AI credits según el modelo y los tokens.
- **Estrategias:**
  - **Resumir el contexto** cuando la conversación crece: *"Based on our previous discussion about user authentication, now add rate limiting…"*;
  - **Reiniciar y dar contexto enfocado** para una funcionalidad nueva (`/clear` o chat nuevo);
  - **Referencias concisas** al trabajo previo en lugar de repetir implementaciones completas.

## Role prompting

Pide a Copilot que actúe como un experto concreto para obtener código más específico a la primera:

| Rol | Prompt de Learn | Qué aporta |
|---|---|---|
| **Seguridad** | *"Act as a cybersecurity expert. Create a password validation function… follows OWASP guidelines."* | Saneado de entradas, protección frente a ataques, buenas prácticas |
| **Rendimiento** | *"Act as a performance optimization expert. Refactor this sorting algorithm to handle large datasets efficiently."* | Algoritmos y estructuras eficientes, memoria, escalabilidad |
| **Testing** | *"Act as a testing specialist. Create comprehensive unit tests for this payment processing module, including edge cases and error scenarios."* | Cobertura, casos límite, *mocks*, errores |

## Tipos de prompt en Copilot Chat

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/4-github-copilot-data)

| Tipo | Ejemplo |
|---|---|
| **Direct questions** | "How do I implement a quick sort in Python?" |
| **Code-related requests** | "Write a function to calculate factorial", "Fix this error" |
| **Open-ended queries** | "What are the best practices for writing clean code?" |
| **Contextual prompts** | "Here's part of my code, can you suggest improvements?" |

- La ventana de contexto es limitada. Learn recomienda **dividir los problemas complejos** en consultas pequeñas y aportar **solo los fragmentos relevantes**.

## Prompts para casos concretos

> Fuente: [GitHub Docs: Prompt engineering for Copilot Chat](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering)

| Objetivo | Qué incluir en el prompt |
|---|---|
| **SQL** | Dialecto (PostgreSQL, T-SQL...), esquema (tablas y columnas) y **consultas parametrizadas** |
| **Evitar APIs inventadas** | Librería **y versión exacta**; "usa solo APIs documentadas y dilo si no estás seguro" |
| **Salida para CI** | Formato exacto: "devuelve **solo JSON válido** con este esquema, sin texto adicional" |
| **Logs y privacidad** | Qué registrar (id de petición, estado) y qué **nunca** (tokens, contraseñas, PII) |
| **Refactor acotado** | Selecciona la función (`#selection`) y di **qué no debe cambiar** (firma, comportamiento) |
| **Plan antes que código** | "Describe los pasos, riesgos y rollback; **no escribas código todavía**" (o `/plan`) |
| **Secretos** | Leer de variables de entorno o de un gestor de secretos; nada de credenciales en el código |

## Trampas típicas del examen

- 4 S: **Single, Specific, Short, Surround**. "Surround" = **nombres descriptivos y archivos relacionados abiertos**.
- **Un ejemplo** = one-shot; **varios** = few-shot; **ninguno** = zero-shot.
- Respuesta mejorable → **assert and iterate**: refinar el comentario con detalles y ejemplos.
- Conversación larga y cara → **resumir contexto** o **reiniciar** con contexto enfocado.
- "Act as a…" = **role prompting**.
