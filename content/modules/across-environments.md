# Copilot en el IDE, Chat, GitHub.com, CLI y la Copilot App

Basado en el módulo oficial **[GitHub Copilot Across Environments](https://learn.microsoft.com/training/modules/github-copilot-across-environments/)** (GitHub Copilot Fundamentals, parte 1), completado con [GitHub Docs sobre Copilot CLI](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-copilot-cli). Cubre *"Use GitHub Copilot in the IDE"*, *"Use GitHub Copilot CLI"* y los comandos y opciones de Copilot Chat.

## Completado de código

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/github-copilot-across-environments/2-code-completion-with-git-hub-copilot)

- **Sugerencias automáticas** mientras escribes: a veces la línea, a veces un bloque. Puedes **aceptarla entera, aceptar una parte o ignorarla**. El texto gris se llama *ghost text*.
- **Panel de varias sugerencias:**
  - pasa el ratón sobre la sugerencia para ver el panel de control y sus flechas;
  - o usa **Alt+]** (siguiente) y **Alt+[** (anterior); en macOS, **Option**.
- **Se adapta a tu estilo:** implementa métodos a partir del nombre, sigue tus convenciones de nombres, tu formato (indentación, llaves), tu estilo de comentarios y los patrones de diseño del proyecto.

### Dar contexto con comentarios

Copilot interpreta la intención de los comentarios y los cruza con el código y el proyecto.

| Tipo | Uso |
|---|---|
| **Inline comments** | Explicación breve junto a una línea |
| **Block comments** | Explicación larga de una función o clase |
| **Docstrings** | Documentación formal (por ejemplo, en Python) |
| **TODO comments** | Trabajo pendiente |
| **API documentation** | Uso y parámetros de una función |

Ejemplos de Learn:

- un comentario "invertir una cadena" → slicing con paso -1;
- un comentario sobre "libros favoritos" → la variable `favorite_books`;
- pasos de *bubble sort* en comentarios → una implementación que los sigue.

**Referencias de Learn:**

- buen soporte en Python, JavaScript, Java, TypeScript, Ruby, Go, C# y C++;
- el plan **Free** incluye **2.000 completados y 50 mensajes de chat al mes** (los límites pueden cambiar).

## Copilot Chat en el IDE

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-across-environments/3-git-hub-copilot-chat)

- Útil para generar código complejo (regex, SQL), depurar y explicar código.
- **Inline chat:** selecciona código → clic derecho → Copilot → inline chat. Por ejemplo: *"I'm getting a NullReferenceException in this method…"*.
- **Acotar el contexto:** `#file:controller.js`; `@terminal how do I fix this error?`

| Slash command | Ejemplo en Learn |
|---|---|
| `/doc` | Añade comentarios al código |
| `/explain` | `/explain the #file:controller.js` |
| `/fix` | Propone arreglos |
| `/generate` | `/generate code to find the root of a number in client.js` |
| `/optimize` | `/optimize the calculate method in controller.js` |
| `/tests` | `/tests using Mocha` |
| `/new` | Crea un proyecto nuevo; luego **Create Workspace** |

- **Agentes / participants:**
  - `@terminal`: preguntas de línea de comandos ("¿cuál es el archivo más grande?", "explica el último comando");
  - `@vscode`: preguntas sobre el editor (depuración, ajustes).
- **Modelos:** Learn indica que un modelo estándar consume 1 premium request por petición y uno de razonamiento premium, más.
- **Feedback:** pulgar arriba o abajo al pasar el ratón sobre una sugerencia.

## Copilot en GitHub.com

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/github-copilot-across-environments/4-git-hub-copilot-github-web)

Aparece como **botón de chat** y como sugerencias integradas en:

- **Repositorios:** explicar código, describir el proyecto (propósito, arquitectura, componentes) y generar documentación (README, API).
- **Pull requests:**
  - resúmenes (**PR Summary button**, normalmente **1–2 PRU**);
  - sugerencias de revisión;
  - **resolver conflictos de merge**;
  - actualizar README y changelogs.
- **Issues:** dividir en tareas, proponer soluciones, pasos de reproducción.
- **Discussions:** ayuda para redactar respuestas.
- **Code review:** seguridad y rendimiento (normalmente **1–3 PRU** por revisión).
- **Explain error en GitHub Actions:** analiza los logs del workflow, encuentra la causa raíz y propone una corrección.
- **Tareas de agente en segundo plano** mientras haces otras cosas.

## GitHub Copilot CLI

> Fuentes: [Learn, unidad 5](https://learn.microsoft.com/training/modules/github-copilot-across-environments/5-git-hub-copilot-for-the-command-line) · [GitHub Docs: Copilot CLI](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-copilot-cli)

### Instalación

| Método | Comando | Fuente |
|---|---|---|
| Homebrew | `brew install copilot-cli` | Learn y Docs |
| Script oficial | `curl -fsSL https://gh.io/copilot-install \| bash` | Learn |
| npm | `npm install -g @github/copilot` (requiere **Node.js 22+**) | Docs |
| WinGet | `winget install GitHub.Copilot` | Docs |

### Autenticación y requisitos

- Usa tu autenticación de GitHub y **funciona de forma independiente de GitHub CLI** (aunque reutiliza tus credenciales).
- Necesitas acceso a Copilot.
- En organizaciones, los administradores deben habilitar la policy de la CLI. Para los **cloud sandboxes**, la policy **Cloud Sandbox access**.

### Modos

- **Interactivo:** `copilot`.
- **Prompt directo:**
  - Learn: `copilot -i "explain brew install git"`;
  - Docs: el modo **programático** para scripts es `copilot -p "…"`.
- `@` en modo interactivo para añadir un archivo como contexto.

### Slash commands (Learn)

- `/help`, `/exit`, `/feedback`
- `/explain <comando>` y `/suggest <tarea>`
- `/revise`: revisar la última sugerencia
- `/model <modelo>`: elegir modelo
- `/theme`
- `/skills`: gestionar skills
- `/mcp`: gestionar servidores MCP
- `/list-dirs`: ver directorios permitidos
- `/reset-allowed-tools`
- `/sandbox enable`: sandbox local

Learn indica que **los slash commands no se pueden sustituir por lenguaje natural**.

Otros comandos que cita GitHub Docs: `/login`, `/resume` (retomar sesiones), `/delegate` (enviar la tarea al agente en la nube) y `/usage`.

### Permisos y sandbox

- **Trusted directories:** la primera vez pregunta si confías en la carpeta, porque puede **leer, modificar o ejecutar** archivos en ella.
- `--allow-tool` / `--deny-tool`: permiten o restringen comandos de shell y modificaciones de archivos. `--allow-all-tools` lo aprueba todo.
- **Permisos de rutas y de URLs:** qué directorios y qué dominios externos puede usar.
- **Sandbox local:** `/sandbox enable` restringe el sistema de archivos, la red y el acceso al sistema operativo.
- **Cloud sandbox:** `copilot --cloud` crea un entorno Linux aislado alojado por GitHub, sobre Azure Container Apps Sandboxes. Estados: **Active**, **Stopped** (estado guardado) y **Deleted**.

> Ojo: la antigua extensión `gh copilot` (`gh copilot suggest/explain`) está retirada. La CLI actual es `copilot`.

## La GitHub Copilot app

> Fuente: [Learn, unidad 6](https://learn.microsoft.com/training/modules/github-copilot-across-environments/5-1-github-copilot-app)

- **App de escritorio nativa** (macOS, Windows y Linux) para gestionar el trabajo **de principio a fin**: issue → código → PR → merge.
- Está construida sobre el **runtime de Copilot CLI**, así que tus herramientas, skills y configuración de la CLI se mantienen.
- **Complementa** al IDE, a la CLI y a GitHub.com; no los sustituye.
- **Sesiones de agente:**
  - cada una ligada a una **rama o PR**;
  - aisladas con **Git worktrees**, de modo que varias pueden ir **en paralelo** sin interferir.

| Modo de sesión | Comportamiento | Ideal para |
|---|---|---|
| **Interactive** | Propone cambios y espera tu aprobación en cada paso | Tareas exploratorias o colaborativas |
| **Plan** | Presenta un plan detallado antes de tocar nada; puedes ajustarlo | Tareas complejas que requieren revisión |
| **Autopilot** | Implementa, ejecuta tests, itera y termina con mínima intervención | Trabajo rutinario y bien definido |

- **`/chronicle`:** resume el trabajo de las sesiones de la app y de la CLI. Por ejemplo, `/chronicle standup`.
- **Dictado por voz:** se transcribe con un **modelo local** en el dispositivo.
- **Ciclo de vida del PR:** revisión del diff, checks y CI, y respuesta al feedback.
- **Agent Merge:** atiende comentarios, arregla checks que fallan y lleva el PR hasta el merge.

| Superficie | Para qué |
|---|---|
| **Copilot app** | Flujos de agente de principio a fin, tareas en paralelo |
| **IDE** | Editar y depurar código |
| **CLI** | Terminal, automatización, scripts |
| **GitHub.com** | Issues, PRs, colaboración asíncrona |

## Trampas típicas del examen

- Varias sugerencias: **Alt+]** / **Alt+[**, o el panel al pasar el ratón.
- Comentarios para dar contexto: **inline, block, docstrings, TODO y documentación de API**.
- `@terminal` y `@vscode` son **participants/agentes**; `#file:` **acota el contexto**.
- Error en un workflow de Actions → **Explain error** en GitHub.com.
- CLI: **trusted directory** la primera vez; `--deny-tool` para bloquear; `/sandbox enable` (local) frente a `--cloud` (nube).
- Copilot app: sesiones en paralelo gracias a **Git worktrees**; modos **Interactive, Plan y Autopilot**.
