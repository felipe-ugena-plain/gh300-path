# Funciones avanzadas: planificar, preguntar e implementar

Basado en el módulo oficial **[Using advanced GitHub Copilot features](https://learn.microsoft.com/training/modules/advanced-github-copilot/)** (GitHub Copilot Fundamentals, parte 1). Cubre los comandos, opciones y límites de Copilot Chat y el flujo de planificar → revisar → implementar.

Objetivos del módulo oficial:

- usar slash commands para planificar cambios, revisarlos e implementarlos;
- interactuar con Copilot mediante el Chat;
- hacer preguntas fundamentadas en tu proyecto y usar Agent para implementar los cambios revisados.

## Lo básico que da por supuesto

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/advanced-github-copilot/2-advanced-github-copilot-features)

- Las sugerencias inline son **ghost text**: **Tab** para aceptar.
- **No hace falta prompt:** Copilot usa el código que editas y el contenido relacionado de **otros archivos abiertos**.
- Puedes pedirle cosas con un **comentario**, en la **vista de Chat** (Chat → Open Chat) o con **inline chat**.
  - Inline chat: **Ctrl+I** / **Cmd+I**, o Chat → Open Inline Chat.
  - Te mantiene en el código sin cambiar de panel.
  - Si el archivo pertenece a una sesión de edición activa, el atajo puede abrir **Ask in Chat** de esa sesión.

## Planificar con /plan

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/advanced-github-copilot/2-advanced-github-copilot-features)

- Los slash commands **lanzan flujos de trabajo** en la vista de Chat.
- Su disponibilidad depende del **tipo de sesión, la versión del editor y las personalizaciones instaladas**.
- **No supongas que un comando de la vista de Chat funciona en inline chat**; allí usa una petición en lenguaje natural.
- **`/plan`** investiga la tarea y propone un plan de implementación:

```text
/plan Add GET /regions/{region} to return the city names in weather.json. Preserve the existing endpoints and identify the tests needed to verify the change.
```

### Flujo de revisión del plan

1. Aparece una tarjeta **Review Plan** → **Open Full Plan** (en algunas sesiones, *Open Plan* o *Plan summary*).
2. Comprueba que **conserva lo existente** e incluye **cómo verificar** el cambio.
3. ¿Quieres cambios? Escribe feedback → **Submit Feedback** → revisa el plan actualizado.
4. Decide:
   - **Approve Plan Only**: guarda el plan **sin implementarlo**;
   - **Implement Plan**: empieza a implementar. **Es independiente de los permisos de las tools**: revisa antes los permisos de la sesión.
5. Tras implementar, **revisa los cambios y ejecuta los tests**.

### Ask o Agent

| Agente | Para qué |
|---|---|
| **Ask** | Entender el código **sin cambiarlo** |
| **Agent** | **Implementar** un cambio y trabajar en su verificación |

Adjunta archivos o salidas relevantes para fundamentar las respuestas, y revisa siempre el resultado.

## Técnicas aplicadas

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/advanced-github-copilot/4-applied-copilot-techniques)

### Prompts implícitos con slash commands

- Seleccionas código, **Ctrl+I** y escribes solo **`/fix`**. Copilot entiende el problema sin más explicación.
  - Ejemplo de Learn: `contents = file.read` (sin paréntesis) → *"add parentheses after file.read to call the read method"*.
- **Los slash commands dan mejores respuestas sin prompts largos.** Funcionan en inline chat y en la vista de Chat.

| Comando | Qué hace |
|---|---|
| `/doc` | Añade comentarios al código |
| `/explain` | Explica el código |
| `/generate` | Genera código para responder a la pregunta |
| `/help` | Ayuda sobre Copilot Chat |
| `/optimize` | **Analiza y mejora el tiempo de ejecución** |
| `/tests` | Crea tests unitarios |
| `/fix` | Corrige el código seleccionado |

### Contexto selectivo

- Copilot puede usar **todo el workspace o la salida del terminal** como contexto, sin que abras muchos archivos.
- Ejemplo: *"I need to create a Dockerfile for this project…"* → explica cada paso.
  - Si no encaja, **refina**: *"…make sure you are using a Virtual Environment for Python."*
- **`@terminal`** da ayuda a partir de la salida del terminal: *"@terminal How do I fix the error message I'm seeing?"*
- **Si te atascas:** reformula el prompt o empieza a escribir código para que Copilot lo complete.
- **Por defecto, Copilot usa los archivos abiertos en el editor como contexto adicional.**

## Trampas típicas del examen

- Plan → **Approve Plan Only** (no implementa) frente a **Implement Plan** (implementa; revisa antes los permisos de las tools).
- Mejorar el rendimiento → **`/optimize`**. Explicar → **`/explain`**. Corregir → **`/fix`**.
- No todos los slash commands del Chat funcionan en inline chat.
- El error está en el terminal → **`@terminal`**.
- Ask = sin cambios. Agent = implementa y verifica.
