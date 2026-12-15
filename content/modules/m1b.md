# Módulo 1B: Copilot CLI, agentes, GitHub.com y administración

Segunda parte del dominio **Use GitHub Copilot features (25–30%)**. Cubre:

- Copilot CLI;
- Agent Mode, Copilot Edits, MCP, Agent Sessions y Sub-Agents;
- code review, Spaces, Spark y resúmenes de PR;
- *policies* de organización, audit log y REST API.

## Copilot CLI

### Qué es y por qué ayuda

**GitHub Copilot CLI** es un agente de Copilot que vive en la terminal. Dentro de tu directorio de trabajo puede:

- entender el repositorio y responder preguntas sobre él;
- **editar y crear archivos**, **ejecutar comandos** y generar scripts;
- trabajar con GitHub (issues, PRs, repos) gracias al **GitHub MCP server**, que trae integrado;
- usar más servidores MCP que configures.

Ventajas para el desarrollador:

- no sales de la terminal (menos *context switching*);
- automatizas tareas repetitivas;
- lo puedes usar en scripts y pipelines (modo programático).

> Ojo: sustituye a la antigua extensión `gh copilot` (`gh copilot suggest` / `gh copilot explain`), que se retiró.

### Instalación

| Método | Comando | Nota |
|---|---|---|
| npm | `npm install -g @github/copilot` | Requiere **Node.js 22 o superior** |
| WinGet (Windows) | `winget install GitHub.Copilot` | |
| Homebrew (macOS/Linux) | `brew install copilot-cli` | |

Requisitos:

- Un plan de Copilot.
- Si el acceso viene de una organización, la **policy de Copilot CLI** debe estar habilitada.

Primer arranque:

1. Ejecutas `copilot`.
2. Te pide **confiar en el directorio actual** (*trusted directory*).
3. Si no tienes sesión iniciada, usas `/login`. También vale una variable `GH_TOKEN` o `GITHUB_TOKEN` con un token válido.

### Uso interactivo y en sesiones

| Elemento | Qué hace |
|---|---|
| `copilot` | Abre una sesión interactiva |
| `@ruta/archivo` | Menciona un archivo para añadirlo al contexto |
| `/` | Lista los slash commands |
| `!comando` | Ejecuta un comando de shell directamente, sin pasar por el modelo |
| `/help` | Ayuda |
| `/login` | Iniciar sesión |
| `/model` | Cambiar de modelo |
| `/mcp` | Gestionar servidores MCP |
| `/resume` (o `copilot --resume` / `--continue`) | Retomar una sesión anterior |
| `/usage` | Ver el uso de la sesión (premium requests, tokens) |
| `/delegate` | Enviar la tarea al **coding agent en la nube**, que abre un PR |
| `/add-dir` | Dar acceso a otro directorio |

- **Sesiones:** el historial queda guardado y puedes continuarlo más tarde. Así se cumple el punto del temario "use CLI interactively and in sessions".
- **Aprobación de tools:** antes de ejecutar un comando de shell o escribir un archivo, la CLI pide permiso. Puedes aprobarlo una vez o para toda la sesión.

### Modo programático (scripts y CI)

```bash
copilot -p "Genera un script bash que comprima los logs de más de 7 días" --allow-tool 'write'
copilot -p "Revisa los cambios y crea un commit" --allow-tool 'shell(git)' --deny-tool 'shell(git push)'
```

- `-p` / `--prompt`: ejecuta un único prompt sin sesión interactiva.
- `--allow-tool` / `--deny-tool`: aprueban o deniegan tools concretas. La denegación gana sobre la aprobación.
- `--allow-all-tools`: aprueba todo, sin preguntar. Úsalo con cuidado y solo en entornos aislados.

### Generar scripts y gestionar archivos

Ejemplos típicos que pide el temario:

- "crea un script de PowerShell que...";
- "renombra todos los .txt a .md";
- "organiza esta carpeta por fecha";
- "explica este comando de `awk`";
- "convierte este CSV en JSON".

La CLI propone el cambio, te pide permiso y lo aplica en tu directorio de trabajo.

## Agentes: Agent Mode, Edits, MCP, sesiones y sub-agentes

### Repaso rápido

- **Copilot Edits (Edit mode):** cambios multiarchivo sobre un *working set* que tú controlas.
- **Agent mode:** autónomo. Planifica, edita, ejecuta comandos e itera usando tools.

### MCP (Model Context Protocol)

- **Estándar abierto** para conectar modelos con **tools y datos externos**.
- Arquitectura:
  - el **host** (VS Code o la CLI) contiene un **cliente MCP**;
  - el cliente habla con **servidores MCP**;
  - los servidores exponen *tools*, *resources* y *prompts*.
- **Configuración en VS Code:** `.vscode/mcp.json`, para compartirla con el equipo, o en los ajustes de usuario.
- **GitHub MCP server:** da acceso a issues, PRs, repos, Actions y Spaces. Existe en versión remota (alojada por GitHub) y local.
- **Business/Enterprise:** la policy **"MCP servers in Copilot"** controla si se pueden usar. Las organizaciones pueden restringir qué servidores se permiten.

### Agent Sessions

- Cada tarea de un agente es una **sesión**: local en el IDE, en segundo plano, de la CLI o en la nube (coding agent).
- Puedes **ver, seguir, retomar y gestionar** sesiones desde la vista de sesiones del IDE, desde la página de agentes en GitHub.com o con `/resume` en la CLI.

### Sub-agentes (delegación)

- El agente principal **delega** una subtarea a un sub-agente, por ejemplo "investiga cómo funciona el módulo de pagos".
- El sub-agente trabaja con **su propio contexto aislado** y devuelve solo el resultado.
- **Por qué** (palabra clave del examen: *optimized context usage*):
  - la *context window* del agente principal no se llena con pasos intermedios;
  - las subtareas pueden ir en paralelo.

## Copilot coding agent (en la nube)

- Le **asignas un issue a Copilot**. También puedes lanzarlo desde Copilot Chat, desde la página de agentes o con `/delegate` en la CLI.
- Trabaja en un **entorno efímero de GitHub Actions** y en una **rama `copilot/...`**.
- Abre un **pull request** (borrador) y te pide revisión.
- **Iteras** dejando comentarios en el PR que mencionan a `@copilot`.
- **Controles de seguridad:**
  - solo hace push a sus propias ramas, nunca a la rama por defecto;
  - los workflows de Actions de su PR necesitan aprobación para ejecutarse;
  - quien pidió el PR no puede aprobarlo él mismo como revisión requerida;
  - tiene un firewall de red configurable.
- **Personalizar el entorno:** `.github/workflows/copilot-setup-steps.yml`, para instalar dependencias y herramientas antes de que empiece.
- **Coste:** consume minutos de Actions y premium requests.

## Copilot en GitHub.com

### Copilot code review

- Añades a **Copilot como reviewer** en un PR. También puede ejecutarse **automáticamente** con *rulesets* o con una opción personal.
- Deja revisiones de tipo **"Comment"**: **nunca aprueba ni pide cambios**, así que **no cuenta para las aprobaciones obligatorias**.
- Sus sugerencias de cambio se pueden aplicar con un clic.
- **Estándares personalizados:** se definen con las **instructions files** (`.github/copilot-instructions.md` y path-specific).
- Las organizaciones lo controlan con **Copilot Code Review policies**.

### Pull request summaries

Copilot redacta la **descripción del PR** a partir del *diff*: qué cambia y por qué. Es distinto de la code review, que comenta el código.

### Copilot Spaces

- Colecciones **curadas de contexto**: repos, archivos, PRs, issues, notas y texto libre.
- Sirven para **fundamentar (*ground*) las respuestas** del Chat sobre un tema.
- Se mantienen sincronizados con el código y se pueden **compartir** con la organización.
- Desde el IDE se usan a través del **GitHub MCP server**.

### GitHub Spark

Crea y despliega **micro-apps full-stack desde lenguaje natural**, con hosting y runtime gestionados. Está disponible en los planes superiores (Pro+ y Enterprise).

## Administración en la organización

### Policies

- Se fijan a nivel **enterprise** (manda sobre las organizaciones) o **organization**.
- Controlan:
  - qué funciones están disponibles en **IDEs y GitHub.com** (Chat, CLI, coding agent, code review, MCP, preview features);
  - qué **modelos** se permiten;
  - la opción **suggestions matching public code** (Block o Allow).
- **Asignación de seats:** a todos los miembros, o a usuarios y equipos seleccionados.

### Audit log

- Registra **eventos administrativos** de Copilot (`copilot.*`): cambios de policies, de seats, de content exclusion...
- Para filtrar: `action:copilot`.
- **No registra prompts ni respuestas.**

### REST API para gestionar suscripciones

| Endpoint | Para qué |
|---|---|
| `GET /orgs/{org}/copilot/billing` | Configuración y resumen de seats |
| `GET /orgs/{org}/copilot/billing/seats` | Listar todos los seats asignados |
| `POST /orgs/{org}/copilot/billing/selected_users` | Asignar seats a usuarios |
| `DELETE /orgs/{org}/copilot/billing/selected_users` | Quitar seats a usuarios |
| `POST` / `DELETE /orgs/{org}/copilot/billing/selected_teams` | Lo mismo, por equipos |

- **Permisos:** con un token clásico necesitas el scope `manage_billing:copilot`.
- **Quitar un seat:** queda en **pending cancellation** hasta el final del ciclo de facturación.
- Para métricas de uso existe además la API de **Copilot metrics**.

## Trampas típicas del examen

- Code review de Copilot = **solo comentarios**. No sirve para cumplir "1 approval required".
- Policy de enterprise frente a policy de organización: **gana la de enterprise**.
- `gh copilot suggest` está **retirado**. La CLI actual es `copilot`.
- Sub-agentes → respuesta clave: **contexto aislado / uso optimizado del contexto**.
- El audit log **no** guarda prompts.
- Spaces = **contexto curado y compartible**. Spark = **crear apps**. No los confundas.

## Lecturas oficiales

- [Copilot CLI: primeros pasos](https://docs.github.com/en/copilot/get-started/cli-quickstart)
- [About Copilot coding agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent)
- [About Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review)
- [REST API: Copilot user management](https://docs.github.com/en/rest/copilot/copilot-user-management)
- [About Copilot Spaces](https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces)
