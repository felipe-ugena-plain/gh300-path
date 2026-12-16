# Agent mode: desarrollo autónomo en el IDE

Basado en el módulo oficial **[Building applications with GitHub Copilot agent mode](https://learn.microsoft.com/training/modules/github-copilot-agent-mode/)** (GitHub Copilot Fundamentals, parte 2), completado con GitHub Docs y la documentación de VS Code y Visual Studio. Cubre el punto del temario *"Trigger Copilot through inline suggestions, chat, CLI, and agent mode"* y parte de *"Explain Agent Mode, Copilot Edits, MCP, Agent Sessions and Sub-Agents"*.

Objetivos del módulo oficial:

- desarrollar con VS Code dentro de un GitHub Codespace;
- pedir al agent mode que cree una aplicación;
- usar archivos de documentación para dar instrucciones al agent mode;
- entender cómo itera sobre el código para corregir errores, refactorizar y crear funciones nuevas.

## Qué es el agent mode

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/github-copilot-agent-mode/2-what-is-agent-mode)

- Learn lo describe como un **"peer programmer" autónomo**, no como un autocompletado.
- **Entiende todo el workspace**, procesa la tarea de forma dinámica e **itera sobre su propio resultado** para mejorarlo.
- Ejemplos de tareas que asume:
  - crear aplicaciones desde cero;
  - refactorizar en varios archivos;
  - escribir y ejecutar tests;
  - migrar código legacy a frameworks modernos;
  - generar documentación, integrar librerías y responder preguntas complejas sobre el código.

### El ciclo iterativo

Para cada tarea, el agent mode:

1. **Determina los archivos y dependencias relevantes** antes de editar.
2. **Propone y ejecuta cambios** coherentes con la estructura del proyecto.
3. **Ejecuta comandos de terminal** cuando hace falta: compilar, instalar dependencias, ejecutar tests.
4. **Supervisa y refina** su resultado, iterando para corregir problemas.

Todo ello "manteniendo al desarrollador en control total".

### Las cuatro formas de interactuar con Copilot

Learn las presenta como niveles crecientes de automatización:

| Forma | Qué hace |
|---|---|
| **Inline suggestions** | Autocompletado avanzado en tiempo real mientras escribes |
| **Copilot Chat** | Panel de chat con respuestas adaptadas a los archivos y dependencias del proyecto |
| **Copilot Edits** | Cambios estructurados en **varios archivos** para cumplir un objetivo concreto |
| **Agent mode** | La opción **más automatizada**: orquesta tareas, refina su propio resultado e itera varias veces |

## Cómo trabaja en la práctica

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-agent-mode/3-explore-the-power)

### Operación autónoma

Analiza la petición, identifica archivos, decide qué comandos ejecutar e implementa la solución **sin instrucciones paso a paso**.

- Ejemplo de Learn, *"Create a new REST API endpoint"*:
  - crea `routes/api.js`;
  - actualiza `app.js`;
  - ejecuta `npm install express`;
  - genera `tests/api.test.js`.

### Tareas de varios pasos

Descompone la tarea en acciones secuenciales.

- Ejemplo, *"integrar una base de datos"*:
  1. ejecuta `npm install mongoose`;
  2. crea la conexión en `database.js`;
  3. modifica `.env`;
  4. define el modelo en `models/userModel.js`;
  5. escribe tests en `tests/userModel.test.js`.

### Draft → Review → Accept

Ejemplo: añadir autenticación de usuarios.

| Fase | Qué ocurre |
|---|---|
| **Draft** | Genera `middleware/auth.js`, `routes/auth.js`, `utils/password.js` (hash de contraseñas) y `views/login.html` |
| **Review** | **Evalúa su propio borrador**: detecta vulnerabilidades en el manejo de contraseñas, propone mejor gestión de errores, validación extra en casos límite y tests unitarios |
| **Accept** | Tú revisas una implementación refinada, lista para PR, con seguridad, validación, convenciones del proyecto, documentación y tests |

### Construir la base de un proyecto

Para un microservicio nuevo genera:

- la estructura de carpetas (`src/`, `tests/`, `config/`);
- `package.json`, `Dockerfile` y `.gitignore`;
- la configuración de tests (`jest.config.js`);
- CI/CD (`.github/workflows/test.yml`);
- plantillas de entorno (`.env.example`);
- logging y *health checks*.

El desarrollador se queda con la **lógica de negocio**, el modelo de dominio y las integraciones especializadas.

### Conciencia de contexto

Usa los archivos del proyecto, las dependencias y sus **acciones anteriores**.

- Ejemplo: en un proyecto React reconoce el tipo de proyecto por `package.json`, ejecuta `npm run build` y prepara scripts de despliegue acordes con los workflows existentes.
- **Cuanto más claro y completo sea el contexto, más precisos son los resultados.**

### Auto-corrección (*self-healing*)

Si hay un error, lo **detecta, lo corrige y vuelve a validar**.

- Ejemplo: los tests generados fallan por un error de sintaxis; el agente encuentra la causa, la arregla y **vuelve a ejecutar los tests hasta que pasan**.

### Control del desarrollador

Cada acción propuesta se puede **revisar, ajustar o revertir** en cualquier momento.

### Limitaciones según Learn

- Puede tener problemas con **lógica de dominio especializada**, **reglas de negocio sutiles** o cuando **falta contexto crítico**.
- Si la lógica de negocio está mal documentada, el resultado será menos preciso y necesitará más revisión manual.
- De ahí el objetivo del módulo: **documentar bien** (instructions, README y documentación del repo) para guiar al agente.

## Control, aprobaciones y deshacer

> Fuentes: [Visual Studio: agent mode](https://learn.microsoft.com/visualstudio/ide/copilot-agent-mode) · [VS Code: agentes en el chat](https://code.visualstudio.com/docs/copilot/chat/chat-agent-mode) · [GitHub Docs: chat en el IDE](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide)

- **Aprobaciones:** Copilot **pide confirmación antes de ejecutar un comando de terminal o usar una tool que no es integrada**, porque las tools pueden ejecutarse en tu máquina y modificar archivos o datos.
- **Selector de tools:** desde el icono de tools del chat ves y gestionas qué tools tiene disponibles el agente.
- **Parar no deshace:** detener una petición **no revierte** las ediciones ni los comandos que ya terminaron.
- **Checkpoints:** restauran los archivos del workspace **y el historial del chat**, pero **no revierten cambios en servicios externos**.
  - Las ediciones aparecen con botones **Keep** y **Undo**.
  - Los cambios hechos con comandos de terminal no aparecen en esa lista.
- **Mientras trabaja** puedes encolar un mensaje (*Add to Queue*), redirigirlo tras la tool en curso (*Steer with Message*) o cancelar y enviar (*Stop and Send*).
- **Si no ves "Agent" en el selector de modo**, el administrador de tu organización o enterprise puede haber deshabilitado el agent mode para tu IDE.

## Extender el agent mode

> Fuente: [GitHub Docs: use agent mode](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)

- **Tools:** la mayoría de las capacidades del agent mode vienen de las tools que puede llamar.
- **MCP:** amplías el agente con **servidores MCP**, que añaden tools para sistemas externos y para el propio GitHub (GitHub MCP Server).
- **Custom agents:** agentes con su propia persona, tools e instrucciones.
- **Sub-agentes:** entregas una subtarea autocontenida a **otro agente con su propio contexto**.
- **Instrucciones y documentación:** `.github/copilot-instructions.md`, las instructions por ruta y la documentación del repo dan al agente el contexto que Learn señala como clave.

## Coste

> Fuentes: [GitHub Docs: chat en el IDE](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide) · [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-agent-mode/3-explore-the-power)

- **GitHub Docs:** en agent mode, **cada prompt que escribes cuenta como una premium request multiplicada por el multiplicador del modelo**. Con un modelo de multiplicador 0 no consume premium requests. Las acciones de seguimiento que el agente hace por su cuenta (llamadas a tools, pasos intermedios) **no se cobran**.
- **Learn** lo explica de forma algo distinta:
  - cada *handoff* consume aproximadamente 1 PRU (*premium request unit*);
  - una secuencia draft-review suele costar 2–3 PRU;
  - el razonamiento premium suele **duplicar** el consumo.
- GitHub está migrando la facturación a **AI credits** (el módulo de Copilot en la nube ya lo menciona).
- **Para el examen**, quédate con la idea común: el coste depende del **número de prompts y del modelo elegido** (su multiplicador).

## Agent mode frente a Copilot en la nube

> Fuente: [Learn: Copilot en la nube, unidad 1](https://learn.microsoft.com/training/modules/github-copilot-code-agent/1-understand-enable-github-copilot-code-agent)

| | Agent mode (IDE) | Copilot en la nube (cloud agent) |
|---|---|---|
| Dónde corre | En **tu sesión del IDE**, en local | En un entorno **efímero de GitHub Actions** |
| Cómo se lanza | Prompt en el chat, en modo Agent | Asignando un issue, desde el panel de agentes, Chat, la CLI, la API... |
| Visibilidad | Sesión privada; tú haces ramas, commits y PR | Todo queda como **commits en GitHub**, con logs de sesión e historial del PR |
| Interacción | Síncrona, conversación en directo | Asíncrona: la diriges con **comentarios en el PR** |
| Coste | Premium requests / AI credits | Premium requests / AI credits **más minutos de Actions** |

> Consejo del blog de GitHub: prototipa de forma interactiva en agent mode y delega las tareas de seguimiento bien acotadas al agente en la nube.

## Trampas típicas del examen

- "Ejecutar tests, leer errores y corregir hasta que pasen" → **agent mode** (no Edits, no Ask).
- El agent mode **pide aprobación** para comandos de terminal y tools no integradas. No es "totalmente desatendido" por defecto.
- **Restaurar un checkpoint no deshace** cambios en servicios externos.
- La limitación clave que cita Learn: **lógica de negocio especializada o mal documentada**. La mitigación es **dar contexto**: documentación e instructions.
- Agent mode = **local/síncrono**. Cloud agent = **GitHub Actions/asíncrono/PR**.
