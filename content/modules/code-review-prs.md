# Code review y pull requests con Copilot

Basado en el módulo oficial **[Leveling up code reviews and pull requests with GitHub Copilot](https://learn.microsoft.com/training/modules/code-reviews-pull-requests-github-copilot/)** (GitHub Copilot Fundamentals, parte 2). Cubre los puntos del temario sobre *Pull Request summaries*, *customizable review standards via instructions files* y *Copilot Code Review policies*.

Objetivos del módulo oficial:

- explicar cómo Copilot agiliza revisiones y PRs;
- pedir e interpretar revisiones en GitHub.com y conocer sus límites;
- revisar en local, en el IDE, con instrucciones personalizadas;
- usar *premium requests* para análisis profundos;
- automatizar revisiones con *rulesets*;
- aplicar las sugerencias con criterio humano y tests.

## Qué aporta Copilot a la revisión

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/code-reviews-pull-requests-github-copilot/2-github-copilot-review-process)

| Función | Qué hace |
|---|---|
| **PR summaries** | Redacta la descripción del PR: resumen de cambios y lista de archivos afectados. Se lanza desde el **icono de Copilot en el editor de la descripción** |
| **Security fixes** | Integrado con **Code Scanning**, señala vulnerabilidades. Ejemplo: `eval()` con entrada de usuario → propone `JSON.parse()` con un parche *inline* |
| **Explicaciones línea a línea** | Seleccionas código y le pides que lo explique |
| **Borradores de comentarios** | Genera comentarios de revisión según buenas prácticas o las guías del equipo |
| **Revisión en el IDE** | Revisa en local para arreglar problemas **antes** de abrir el PR |
| **Sugerencias en "Files changed"** | Seleccionas una línea o bloque y pides mejoras; el revisor copia la sugerencia a su comentario. **No escribe el trabajo del autor** |

- Learn lo describe como un **revisor automático, no un coding agent**.
- Aplica las guías de **`.github/copilot-instructions.md`**.
- También sirve para **auto-revisar tu PR** antes de pedir revisión a un compañero.

### Coste según Learn

- La code review consume **AI credits** (premium requests) por las llamadas al modelo.
- Además usa **runners de GitHub Actions** para sus capacidades agénticas:
  - en repos **privados** consume el cómputo de Actions incluido;
  - en repos **públicos** es gratis.
- Las revisiones en el IDE también consumen AI credits.

## Copilot como revisor en GitHub.com

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/code-reviews-pull-requests-github-copilot/3-copilot-reviewer-github)

1. Abre el PR.
2. En **Reviewers**, selecciona **Copilot**, como si fuera un compañero.
3. Suele terminar en **menos de 30 segundos**.

- **Tipo de revisión:** deja revisiones de **comentario**, **nunca aprueba ni rechaza**.
  - **No bloquea el merge.**
  - **No cuenta para las aprobaciones obligatorias.**
- **Resultados:** comentarios en las líneas afectadas. Puedes reaccionar, resolver o responder, como con un compañero.
  - Hallazgos típicos: tipos que faltan, formato, posibles bugs.
- **Aplicar cambios:** puedes hacer **commit de las sugerencias directamente** desde el PR.
  - También puedes pedirle una solución a un comentario de un humano: *"Suggest a fix for this review comment: Replace `exec()` with a safer function"* → propone `subprocess.run()`. Después **pruebas en local** y haces commit.
- **Límite:** es **solo consultivo**. Las decisiones de arquitectura, los *trade-offs* y la **aprobación final** son de los humanos.

## Revisar antes y automatizar

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/code-reviews-pull-requests-github-copilot/4-issues-early-automated-reviews-copilot)

### Revisión local en el IDE

- En **VS Code o JetBrains** puedes pedir una revisión de tus cambios **antes de hacer commit**.
- Usa premium requests para diffs grandes y aplica tus instrucciones personalizadas.

### Instrucciones de revisión

- **Todo el repo:** `.github/copilot-instructions.md`. Por ejemplo: *"Focus on security and avoid unsafe string interpolation."*
- **Por ruta:** carpeta **`.github/instructions/`** con archivos **`*.instructions.md`** (por ejemplo `security.instructions.md`). Cada uno empieza con *frontmatter* **`applyTo`**:
  - `applyTo: "app/models/**/*.rb"`
  - `applyTo: "**/*.ts,**/*.tsx"`
  - `applyTo: "**"` (todos los archivos)
- Estas instrucciones se aplican a **Copilot code review y al cloud agent** en las rutas que coinciden.

### Revisión automática

| Alcance | Cómo se activa |
|---|---|
| **Tu cuenta** (requiere **Pro o Pro+**) | Foto de perfil → **Your Copilot** → **Automatic Copilot code review** → **Enabled**. Revisa todos los PRs que abras |
| **Un repositorio** | Settings → Code and automation → **Rules → Rulesets** → New branch ruleset → *Enforcement status: Active* → ramas objetivo → **Require a pull request before merging** → **Request pull request review from Copilot** |
| **Una organización** | Settings de la org → Repository → **Rulesets** → New branch ruleset → repos objetivo por patrón → misma regla **Request pull request review from Copilot** |

- Opcional: **Require conversation resolution before merging**, para obligar a resolver los comentarios.
- **Combinación recomendada con status checks:**
  - Copilot cubre estilo y legibilidad;
  - **code scanning** detecta vulnerabilidades;
  - **los tests** validan la funcionalidad.

## Premium requests: impacto y optimización

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/code-reviews-pull-requests-github-copilot/5-impact-optimization-premium-request-units)

- **Consumen PRU**:
  - revisar un PR grande (por ejemplo, 1.500 líneas en varios archivos aplicando instrucciones);
  - aplicar instrucciones a todo el código;
  - análisis profundos en el IDE.
- **Las tareas ligeras** (un pequeño refactor de una línea) a menudo **no** consumen PRU.
- **Métricas de impacto:**
  - *lead time* del PR (de abierto a mergeado);
  - menos problemas tras el merge;
  - experiencia del desarrollador.
  - Ejemplo de Learn: de 3 días a 1 día en PRs grandes.
- **Optimización:**
  - **alertas al 75%, 90% y 100%** del uso mensual;
  - reservar las revisiones premium para cambios grandes o de riesgo;
  - prompts claros para evitar reintentos;
  - si siempre se agota, **subir de plan**.

## Trampas típicas del examen

- Copilot code review = **comentarios**. No aprueba, no bloquea y no cuenta para "required approvals".
- Estándares de revisión del equipo → **instructions files**, no una policy.
- Revisión automática en todos los PRs de una rama → **ruleset** con **"Request pull request review from Copilot"**.
- Revisión automática de **tus** PRs → ajuste personal, solo en **Pro/Pro+**.
- PR summary (describir el PR) ≠ code review (comentar el código).
- Copilot code review ≠ cloud agent: el revisor **no hace commits por su cuenta**.
