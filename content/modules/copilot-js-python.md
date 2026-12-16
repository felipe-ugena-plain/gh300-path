# Copilot con JavaScript y Python

Basado en los módulos oficiales **[Using GitHub Copilot with JavaScript](https://learn.microsoft.com/training/modules/introduction-copilot-javascript/)** y **[Using GitHub Copilot with Python](https://learn.microsoft.com/training/modules/introduction-copilot-python/)** (GitHub Copilot Fundamentals, parte 2). Los dos enseñan lo mismo con lenguajes distintos: mejorar un proyecto existente con prompts bien escritos.

Objetivos de los módulos oficiales:

- abrir el proyecto en un **GitHub Codespace** y comprobar que Copilot está activo en VS Code;
- escribir prompts que generen sugerencias útiles;
- actualizar el proyecto (un portfolio en JavaScript o una API web en Python) y comprobar los cambios.

## Qué es un prompt para Copilot

> Fuentes: [Learn JavaScript, unidad 4](https://learn.microsoft.com/training/modules/introduction-copilot-javascript/4-use-copilot-with-javascript) · [Learn Python, unidad 4](https://learn.microsoft.com/training/modules/introduction-copilot-python/4-use-copilot-with-python)

- Un prompt es **"un conjunto de instrucciones o pautas que ayudan a generar código"**. Puede ser:
  - un **comentario**;
  - una entrada en **Copilot Chat**;
  - el propio **código** que Copilot completa.
- **La calidad del resultado depende de la calidad del prompt.** Un prompt vago puede traer un framework desconocido o un endpoint que espera datos que no tienes.

| | JavaScript | Python |
|---|---|---|
| **Vago** | `// Create an API endpoint` | `# Create an API endpoint` |
| **Específico** | `// Create an API endpoint using the React framework that accepts a JSON payload in a POST request` | `# Create an API endpoint using the FastAPI framework that accepts a JSON payload in a POST request` |

## Buenas prácticas de los dos módulos

1. **Da contexto y ejemplos** con comentarios o código, o refina en Copilot Chat.
2. **Empieza simple y luego detalla:**
   - simple: `create an HTML form with a text field and button`;
   - después: `Add an event listen to the button to send a POST request to /generate endpoint and display response in a div with id "result"`.
3. **Recorre las sugerencias:** **Ctrl+Enter** (**Cmd+Enter** en Mac) para ver varias y elegir la mejor. En Chat puedes seguir interactuando con el resultado.
4. **Si te atascas:** reformula el prompt o **empieza a escribir el código** para que Copilot lo complete.
5. **Archivos abiertos como contexto:** Copilot usa los archivos abiertos en el editor. Si quieres que el Chat se base en otros archivos, **ábrelos o menciónalos** en el prompt.

## El entorno de los ejercicios

- Los dos ejercicios usan un **GitHub Codespace** (VS Code en el navegador) con Copilot activo:
  - JavaScript: actualizar un **portfolio** y ver el resultado en la vista previa;
  - Python: mejorar una **API web**.
- Antes de empezar: comprueba que la **extensión de Copilot está activa** (icono de estado) y que has iniciado sesión con una cuenta con acceso.

## Trampas típicas del examen

- La mejora clave de un prompt: **framework, método HTTP y formato de datos explícitos**.
- Ver varias sugerencias: **Ctrl+Enter** (panel) o **Alt+]** (alternativas inline).
- Copilot usa los **archivos abiertos** como contexto: abre los relevantes.
- Estrategia: **de lo simple a lo detallado**, iterando.
