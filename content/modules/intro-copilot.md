# Introducción a GitHub Copilot

Basado en el módulo oficial **[Introduction to GitHub Copilot](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/)** (GitHub Copilot Fundamentals, parte 1). Cubre *"Enable Copilot in the IDE"*, las formas de invocarlo, los planes y el troubleshooting básico.

Objetivos del módulo oficial:

- cómo ayuda Copilot con sugerencias de código;
- las formas de invocarlo;
- las diferencias entre planes;
- cómo configurarlo;
- cómo resolver problemas.

## Qué es Copilot y dónde está

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/2-github-copilot-your-ai-pair-programmer)

- Un **programador de IA en pareja** para todos los lenguajes populares.
- Admite **modelos de varios proveedores** (OpenAI, Anthropic, Google...). Los modelos disponibles dependen del **plan, la superficie y la policy de la organización**.
- **Cifras de productividad** que cita Learn (investigación de GitHub y Microsoft):
  - **46%** del código nuevo escrito con IA;
  - **55%** más de productividad;
  - **74%** de desarrolladores más centrados en trabajo satisfactorio.

| Superficie | Dónde |
|---|---|
| IDEs | VS Code, Visual Studio, JetBrains, Eclipse, Xcode, Neovim |
| GitHub.com | Chat, cambios de código, resúmenes de PR, code review |
| Terminal | **GitHub Copilot CLI** |
| Escritorio | **GitHub Copilot app** |
| Móvil | GitHub Mobile |
| Chat de empresa | **Slack y Microsoft Teams** (mencionando `@GitHub`) |

## Planes

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/2-github-copilot-your-ai-pair-programmer). Los planes y sus límites cambian con frecuencia: confírmalos en [GitHub Docs: planes](https://docs.github.com/en/copilot/get-started/plans).

| Plan | Lo que lo distingue según Learn |
|---|---|
| **Free** | Gratis. Completados en editores compatibles, **límite mensual de completados y chat** |
| **Pro** | Límites más altos, acceso prioritario a modelos nuevos, generación de tests y explicaciones |
| **Pro+** | Todo Pro y una **asignación mensual de AI credits mayor** |
| **Max** | Todo Pro+, la **mayor asignación individual** y acceso prioritario a modelos premium |
| **Business** | **Gestión centralizada y policies**, filtrado de vulnerabilidades, **code referencing y filtro de código público**, **indemnización de propiedad intelectual**, seguridad y privacidad empresariales |
| **Enterprise** | Todo Business, más: **sugerencias personalizadas con el código interno**, integración con **GitHub Enterprise Cloud**, búsqueda y documentación con IA en todo el código, etiquetas y resúmenes de PR, **personalización a nivel de organización** |

> Pista para el examen: lo que diferencia a Business de los planes individuales es la **gestión de la organización** (policies, seats, exclusiones, indemnización de IP). Lo que añade Enterprise es la **personalización con el código de la empresa** y la integración con **Enterprise Cloud**.

## Formas de interactuar

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/3-interacting-with-copilot)

| Forma | Cómo |
|---|---|
| **Inline suggestions** | Texto gris (*ghost text*). **Tab** acepta; seguir escribiendo o **Esc** rechaza |
| **Comentario → código** | Describe la función en un comentario y pulsa **Enter**; por ejemplo `# Function to reverse a string` → `return s[::-1]` |
| **Varias sugerencias** | Icono de **bombilla**, o **Alt+]** (Windows/Linux) / **Option+]** (Mac) para recorrerlas |
| **Paleta de comandos** | **Ctrl+Shift+P** → "Copilot" → acciones como **Explain This** o **Generate Unit Tests** |
| **Copilot Chat** | Panel de chat en lenguaje natural |
| **Inline chat** | **Ctrl+I** / **Cmd+I** donde está el cursor |
| **Slash commands** | Learn cita `/explain`, `/suggest`, `/tests` y `/comment` |
| **Explain This** | Selecciona código → clic derecho → **Copilot: Explain This** |
| **Generar tests** | Selecciona una función → paleta → **Copilot: Generate Unit Tests** |

## Instalar y configurar

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/4-setup-configure-troubleshoot)

- **Cuenta:** inicia sesión con una cuenta de GitHub con acceso a Copilot. Los ajustes están en GitHub.com → foto de perfil → **Settings** → menú **Code, planning, and automation** → **Copilot**.
- **Extensión:**
  - GitHub.com no necesita extensión;
  - en VS Code instalas **GitHub Copilot** (`GitHub.copilot`) desde el Marketplace y eliges **Sign in to GitHub** si hace falta;
  - también hay extensión para Visual Studio, JetBrains y Neovim.
- **Activar o desactivar** (VS Code): icono de estado en la barra inferior → **Enable/Disable**.
  - Al desactivar puedes elegir **Disable completions** (global) o **Disable completions for LANGUAGE** (por lenguaje).
- **Sugerencias inline:** File → Preferences → Settings → Extensions → GitHub Copilot → **Editor: Enable Auto Completions**.

## Troubleshooting

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/4-setup-configure-troubleshoot)

| Problema | Qué hacer (VS Code) |
|---|---|
| Ver qué pasa | Paleta → **Developer: Open Log File** o **Developer: Open Extensions Logs Folder** |
| Los logs están vacíos | **Help → Toggle Developer Tools** (logs de Electron) |
| **Red, firewall o proxy** | Paleta → escribe "Diagnostics" → **GitHub Copilot: Collect Diagnostics** |

Otras comprobaciones habituales (GitHub Docs):

- que la cuenta tenga **seat o plan** activo;
- que el archivo **no esté excluido** (*content exclusion*);
- que el **lenguaje no esté desactivado**;
- el certificado del proxy corporativo.

### Disponibilidad actual (GitHub Docs)

> Fuente: [GitHub Docs: Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)

- **Copilot no está disponible para GitHub Enterprise Server (GHES)** por ahora.
- **Todos los planes** incluyen **Copilot CLI** y la **Copilot app**. Copilot en la nube está en todos los planes, sujeto a las *policies*.
- **Copilot Free:**
  - solo **selección automática de modelo** (no eliges modelo);
  - **2.000 completados** al mes;
  - agentes limitados.
- **Copilot Student:** gratis para estudiantes verificados, también con selección automática de modelo.
- **Planes de pago con AI credits:** Pro, Pro+ y **Max** (individuales); **Business** y **Enterprise** (organizaciones, con un *pool* compartido).
- **Enterprise** está pensado para empresas que usan **GitHub Enterprise Cloud**.

## Trampas típicas del examen

- **Collect Diagnostics** → problemas de **red, proxy o firewall**.
- **Open Log File** → ver los logs de la extensión.
- **Disable completions for LANGUAGE** → desactivar para un lenguaje sin perderlo en los demás.
- **Business frente a Enterprise:** policies e indemnización (Business) frente a personalización con código interno y Enterprise Cloud (Enterprise).
- **Varias sugerencias:** **Alt+]** / **Option+]** o la bombilla.
