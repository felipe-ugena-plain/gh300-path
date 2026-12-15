# Módulo 1A: Copilot en el IDE y Copilot Chat

Dominio: **Use GitHub Copilot features (25–30%)**. Es el dominio con más peso del examen.

El temario oficial pide, en esta parte:

- habilitar Copilot en el IDE;
- invocarlo con sugerencias inline, chat, CLI y agent mode;
- conocer los límites, opciones, feedback y comandos de Copilot Chat;
- reutilizar *prompt files* para obtener respuestas consistentes.

## Activar Copilot en el IDE

- **Requisitos:** una cuenta de GitHub con acceso a Copilot y la extensión instalada en el IDE.
  - El acceso puede venir de un plan individual (Free, Pro o Pro+) o de un *seat* asignado por la organización (Business o Enterprise).
  - Extensiones: **GitHub Copilot** en VS Code; integrado en Visual Studio; plugin en JetBrains, Xcode o Eclipse.
- **Inicio de sesión:** te identificas con tu cuenta de GitHub, no con una API key.
- **Icono de estado:** muestra si Copilot está activo, deshabilitado para ese lenguaje o bloqueado en ese archivo por *content exclusion*.
  - Desde ahí también puedes pausarlo (*snooze*) o desactivarlo para un lenguaje.
- **Si Copilot llega por la organización:** las *policies* de la org deciden qué funciones tienes, como Chat, CLI, modelos, preview features o MCP.

## Formas de invocar Copilot

| Superficie | Qué es | Cómo se usa (VS Code) |
|---|---|---|
| **Inline suggestions** | *Ghost text* mientras escribes, desde una línea hasta funciones completas | Automático. **Tab** acepta, **Esc** descarta |
| **Next Edit Suggestions (NES)** | Predice tu siguiente edición, también fuera del cursor (por ejemplo, renombrar en cascada) | Tab para saltar a la edición y aceptarla |
| **Inline chat** | Chat dentro del editor, sobre la selección. Devuelve un *diff* | **Ctrl/Cmd+I** |
| **Chat view** | Conversación larga en el panel lateral | Icono de Chat, o Ctrl+Alt+I |
| **Agent mode** | Modo autónomo dentro del Chat | Selector de modo |
| **Copilot CLI** | Agente en la terminal | `copilot` (módulo 1B) |

### Atajos que caen en el examen

En VS Code para Windows y Linux. En macOS se cambian Ctrl por Cmd y Alt por Option.

| Atajo | Acción |
|---|---|
| Tab | Aceptar la sugerencia completa |
| Esc | Descartar |
| Ctrl + → | Aceptar solo la siguiente palabra |
| Alt + ] / Alt + [ | Siguiente o anterior sugerencia alternativa |
| Ctrl + Enter | Abrir el panel con varias sugerencias |
| Ctrl + I | Inline chat |

### El contexto de una sugerencia inline

Copilot construye el prompt con:

- el código **antes y después** del cursor (*fill-in-the-middle*);
- el nombre y el lenguaje del archivo;
- las pestañas abiertas relacionadas (*neighboring tabs*) y los imports;
- las custom instructions.

> Truco: cierra las pestañas que no tengan que ver con lo que haces y abre las que sí. Aparece en preguntas de "cómo mejorar las sugerencias".

## Modos del Chat

| Modo | Qué hace | Cuándo usarlo |
|---|---|---|
| **Ask** | Responde y explica. No modifica archivos | Entender código, preguntar |
| **Edit** (Copilot Edits) | Propone cambios en varios archivos que **tú eliges** (*working set*). Revisas y aceptas cada cambio | Cambios multiarchivo controlados |
| **Agent** | Planifica, decide qué archivos tocar, edita, **ejecuta comandos en la terminal**, lee los errores e itera. Usa *tools*, incluidos servidores MCP | Tareas completas: "añade este endpoint y que pasen los tests" |
| **Plan** | Genera un plan de implementación antes de escribir código | Tareas grandes, para alinear el enfoque primero |

### Matices del agent mode

- Pide confirmación antes de acciones sensibles, como ejecutar un comando o usar una tool, salvo que las hayas aprobado.
- Puedes deshacer sus cambios y volver a puntos anteriores (*checkpoints*).
- Consume más *premium requests* que una pregunta simple, porque hace varias llamadas al modelo.
- **Trampa:** "necesita ejecutar los tests y corregir hasta que pasen" → **Agent**, no Edit. Edit no ejecuta comandos.

## Anatomía de un mensaje de Chat

| Símbolo | Nombre | Ejemplos | Para qué sirve |
|---|---|---|---|
| **@** | *Chat participants* | `@workspace`, `@terminal`, `@vscode`, `@github` | Envía la pregunta a un "experto" en un dominio |
| **/** | *Slash commands* | `/explain`, `/fix`, `/tests`, `/doc`, `/new`, `/clear`, `/help` | Atajos para tareas frecuentes |
| **#** | *Chat variables* (referencias de contexto) | `#file`, `#selection`, `#codebase`, `#terminalSelection` | Añaden contexto concreto al prompt |

- `/clear` o un **chat nuevo** borran el historial. El historial se envía como contexto en cada turno, así que una conversación larga sobre otro tema empeora las respuestas.
- **Feedback:** con pulgar arriba o abajo en cada respuesta. Así se informa de respuestas malas o dañinas.

## Personalización: instructions, prompt files y agents

| Tipo | Ubicación | ¿Se aplica siempre? |
|---|---|---|
| **Repository custom instructions** | `.github/copilot-instructions.md` | Sí, en todas las peticiones del repo |
| **Path-specific instructions** | `.github/instructions/NOMBRE.instructions.md` con `applyTo: "**/*.ts"` en el *frontmatter* | Sí, a los archivos que encajan con el glob |
| **AGENTS.md** | En cualquier carpeta del repo | Lo leen los agentes |
| **Prompt files** | `.github/prompts/NOMBRE.prompt.md` | **No.** Se lanzan a demanda con `/NOMBRE` en el chat |
| **Custom agents** | `.github/agents/NOMBRE.agent.md` | Al seleccionarlos. Definen persona, tools y modelo |
| **Personal** y **organization instructions** | En la configuración de GitHub | Sí |

- **Prioridad si hay conflicto:** personal > repositorio > organización. Copilot combina las capas, pero ante un conflicto manda la del usuario.
- **Instructions frente a prompt files:**
  - Las instructions son reglas permanentes: estilo, versión del lenguaje, convenciones.
  - Los prompt files son tareas reutilizables: "haz una security review", "genera un README".
  - El examen lo plantea como "respuestas consistentes", es decir, *prompt file reuse*.
- **Copilot code review** también lee las instructions files. Así se personalizan sus estándares de revisión.

## Límites y opciones del Chat

- **Context window limitada:** no "ve" todo el repo de golpe. `#codebase` y el índice del repositorio recuperan las partes relevantes.
- **Model picker:** puedes elegir modelo. Cada modelo tiene un **multiplicador de premium requests**, y la organización puede restringir algunos.
- **Límites de uso:** *premium requests* mensuales según el plan, más *rate limits* temporales.
- **No es determinista:** el mismo prompt puede dar respuestas distintas.
- Puede inventarse APIs, así que siempre hay que revisar lo que propone.

## Trampas típicas del examen

- Copilot no ejecuta código para validar una sugerencia inline. El agent mode sí ejecuta comandos, siempre con tu aprobación.
- "Reutilizar un prompt en el equipo" → **prompt file**. "Regla que se aplique siempre" → **instructions file**.
- `@` = participant, `/` = command, `#` = variable. Te darán listas mezcladas.
- Si un archivo no recibe sugerencias pero el resto sí, piensa primero en *content exclusion* (lo vemos en el módulo 6).

## Lecturas oficiales

- [Customization cheat sheet (GitHub Docs)](https://docs.github.com/en/copilot/reference/customization-cheat-sheet)
- [Copilot Chat en el IDE (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide)
- [Temario oficial GH-300](https://learn.microsoft.com/credentials/certifications/resources/study-guides/gh-300)
