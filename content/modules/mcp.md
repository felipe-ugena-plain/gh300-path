# MCP y GitHub MCP Server

Basado en el módulo oficial **[Introduction to MCP Server](https://learn.microsoft.com/training/modules/mcp-server/)** (GitHub Copilot Fundamentals, parte 2). Cubre el punto del temario *"Explain Agent Mode, Copilot Edits, MCP…"*.

Objetivos del módulo oficial:

- entender qué son MCP y GitHub MCP Server y por qué son útiles;
- configurarlo en VS Code;
- usarlo con Copilot Chat para automatizar tareas;
- resolver los problemas habituales.

## Qué es MCP

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/mcp-server/2-simplify-workflow)

- **Model Context Protocol**: Learn lo compara con un **"USB-C para tus herramientas de IA"**, una forma estándar y segura de conectar los modelos con las tools y los datos que necesitan.
- Qué aporta:
  - una biblioteca creciente de tools listas para usar;
  - **flexibilidad para cambiar de proveedor de IA** sin cambiar los flujos de trabajo;
  - integración con los entornos que ya usas.
- **Cliente MCP**: la aplicación que consume los servidores, como un IDE u otra herramienta de IA.

### Tres patrones de conexión

| Patrón | Cómo funciona | Cuándo usarlo |
|---|---|---|
| **Local con datos locales** | El cliente habla con un servidor MCP en tu máquina, que accede a archivos o bases de datos locales | Desarrollo local, datos privados y rápidos |
| **Servidor local como puente a servicios remotos** | Un servidor local llama a APIs web | Cuando quieres que el servidor local haga caché, controles de seguridad o preprocesado |
| **Remoto por internet** | El cliente se conecta a un servidor MCP alojado en internet, que habla con servicios externos | Cómputo en la nube, SaaS, integraciones de terceros |

## GitHub MCP Server

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/mcp-server/2-simplify-workflow)

- Servidor **open source** que conecta Copilot y otras herramientas de IA directamente con tus repositorios. Ofrece **más de 30 tools**:
  - analizar y resumir código;
  - crear y gestionar issues y PRs;
  - automatizar la clasificación (*triage*) de repos y tareas;
  - editar archivos y crear ramas;
  - priorizar PRs e issues.
- **Problema de los servidores locales:** normalmente exigen **Docker**, gestionar tokens y configurar a mano, y no se integran con clientes web como GitHub.com.
- **Versión alojada por GitHub (remota):**
  - sin Docker ni archivos de configuración;
  - **login OAuth con un clic**;
  - funciona en web, escritorio y móvil;
  - admite proveedores de identidad empresariales (**Entra**, **Auth0**);
  - escala automáticamente.

## Configurarlo en VS Code

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/mcp-server/3-configure-connect)

### Remoto con OAuth (recomendado)

1. Paleta de comandos (**Ctrl+Shift+P** / **Cmd+Shift+P**) → **`MCP: Add Server`**.
2. Elige **HTTP (HTTP or Server-Sent Events)**.
3. Server URL: **`https://api.githubcopilot.com/mcp/`**.
4. Server ID: el predeterminado o uno propio.
5. Dónde guardarlo: **user settings** (todos los proyectos) o **workspace settings** (solo este proyecto).
6. Autoriza con GitHub vía **OAuth** (**Allow**).

### Remoto con un Personal Access Token

1. Crea un PAT con los scopes **`repo` y `read:packages`**.
2. Sigue los pasos anteriores, pero **cancela OAuth**.
3. Añade la cabecera y un *input* para pedir el token:

```json
"headers": { "Authorization": "Bearer ${input:github_token}" },
"inputs": [
  { "id": "github_token", "type": "promptString", "description": "GitHub Personal Access Token", "password": true }
]
```

4. Reinicia el servidor MCP e introduce el PAT cuando te lo pida.

### Local con Docker (opcional)

- Requiere **Docker en marcha** y un **PAT**. **No admite OAuth.**

```json
"servers": {
  "github": {
    "command": "docker",
    "args": ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN", "ghcr.io/github/github-mcp-server"],
    "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "${input:github_token}" }
  }
}
```

- **GitHub Enterprise Server:** si la organización restringe los PATs, solo estarán disponibles los scopes de API permitidos. Si están todos restringidos, el servidor no funcionará.

### Troubleshooting

- Comprueba que tienes la sesión de GitHub iniciada en VS Code.
- Con PAT: revisa los scopes y que el token se introdujo bien.
- Busca erratas o campos que falten en la configuración.
- Con Docker: comprueba que está instalado **y en ejecución**.
- Reinicia VS Code o el servidor MCP ante fallos temporales de conexión.

## Usarlo desde Copilot Chat

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/mcp-server/4-use-github-copilot-chat)

1. Abre Copilot Chat y **cambia a Agent mode**: así se activan las tools MCP.
2. Pulsa **Select tools** para ver las funciones disponibles.
3. Pide en lenguaje natural: crear un issue, resumir un repositorio, ver tu trabajo pendiente...

**Buenas prácticas de Learn:**

- **Objetivo claro**: qué quieres y cómo debe ser el resultado.
- **Contexto**: enlaces, referencias, pasos previos.
- **Límites**: di si debe parar en la fase de plan y **limita qué tools MCP están activas**.
- **Confirmación**: pide que resuma el plan antes de cambios grandes.
- **Prompt files o instructions** para guiar el uso de servidores MCP concretos.

## MCP en otros contextos

> Fuentes: [Learn: Copilot en la nube, unidad 4](https://learn.microsoft.com/training/modules/github-copilot-code-agent/4-customize-extend-validate-copilot-code-agent) · [GitHub Docs: MCP](https://docs.github.com/en/copilot/concepts/context/mcp)

| Contexto | Particularidad |
|---|---|
| **IDE (agent mode)** | Tools de servidores locales o remotos; el agente **pide aprobación** para tools no integradas |
| **Cloud agent** | **Solo tools** (ni resources ni prompts); **sin OAuth remoto**; GitHub MCP Server (solo lectura, repo actual) y Playwright por defecto; usa las tools **sin pedir aprobación** |
| **Copilot CLI** | Trae el GitHub MCP Server integrado; `/mcp` para gestionar servidores |
| **Organizaciones Business/Enterprise** | La policy **"MCP servers in Copilot"** controla si se pueden usar |

## Trampas típicas del examen

- MCP = **estándar abierto** ("USB-C"), no un producto de GitHub. GitHub MCP Server es **una implementación** open source.
- Tools MCP en el IDE → hay que estar en **Agent mode**.
- **Docker local no admite OAuth**: necesita PAT.
- URL remota: `https://api.githubcopilot.com/mcp/`.
- Guardar la configuración en **workspace settings** la comparte con el proyecto; **user settings** la aplica a todos tus proyectos.
- Learn recomienda **limitar las tools activas**: menos tools, menos riesgo y más precisión.
