# Copilot en la nube (cloud agent)

Basado en el módulo oficial **[Accelerate development with GitHub Copilot cloud agent](https://learn.microsoft.com/training/modules/github-copilot-code-agent/)** (GitHub Copilot Fundamentals, parte 2). Antes se llamaba *Copilot coding agent*, y las preguntas pueden usar cualquiera de los dos nombres.

Objetivos del módulo oficial:

- explicar en qué se diferencia de los asistentes del IDE;
- habilitarlo, supervisar su uso y gestionar el coste;
- describir sus salvaguardas, riesgos y limitaciones;
- asignarle issues y seguir sus sesiones;
- pedir cambios con `@copilot` y resolver problemas;
- configurar su entorno y ampliarlo con MCP;
- validar su trabajo antes de hacer merge;
- aplicar prácticas de uso responsable.

## Qué es y en qué se diferencia

> Fuente: [Learn, unidad 1](https://learn.microsoft.com/training/modules/github-copilot-code-agent/1-understand-enable-github-copilot-code-agent)

- Un asistente **autónomo dentro de GitHub** que trabaja **en segundo plano**, como un compañero de equipo, en lugar de emparejarse contigo solo en el IDE.
- Le das una **tarea bien acotada** (un bug, una funcionalidad incremental, documentación) y:
  1. crea una rama;
  2. explora el código;
  3. genera un plan de implementación;
  4. escribe el código.
- **Asistente del IDE:** ramas, commits, descripción del PR e iteración quedan en tus manos, en una sesión privada que el equipo no ve.
- **Cloud agent:** hace todo como **commits en GitHub**, con **logs de sesión e historial del PR**. Lo diriges con **comentarios de revisión**, y el equipo ve cada paso.

### Qué tareas le encajan

- Corregir bugs y regresiones.
- Funcionalidades incrementales.
- Mejorar la cobertura de tests.
- Documentación.
- Deuda técnica y tareas "nice to have".
- Mantenimiento: arreglos de seguridad, actualización de dependencias, refactorizaciones acotadas.
- Prototipos de proyectos nuevos.

## Disponibilidad, activación y coste

> Fuente: [Learn, unidad 1](https://learn.microsoft.com/training/modules/github-copilot-code-agent/1-understand-enable-github-copilot-code-agent)

- **Planes:** Copilot **Pro, Pro+, Business y Enterprise**.
- **Repositorios:** todos los alojados en GitHub, **salvo** los propiedad de *managed user accounts* (EMU) y aquellos donde se ha deshabilitado explícitamente.
- **Activación:**
  - en repos de una organización, la gestionan los **administradores de la organización o enterprise**;
  - en repos personales, se configura en **tu configuración de cuenta**.
- **Coste:** usa dos recursos.
  - **Cómputo de GitHub Actions**, por el entorno efímero donde trabaja.
  - **Uso de modelos de IA**: premium requests, que GitHub está migrando a *AI credits*. Depende del modelo y de los tokens.

## Seguridad: salvaguardas integradas

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/github-copilot-code-agent/2-security-risks-limitations-copilot-code-agent) y [unidad 5](https://learn.microsoft.com/training/modules/github-copilot-code-agent/5-responsible-use-github-copilot-code-agent-github)

| Salvaguarda | Detalle |
|---|---|
| **Gobierno** | Las policies de organización y enterprise controlan su disponibilidad; todas las políticas de seguridad siguen aplicando |
| **Entorno restringido** | Sandbox en GitHub Actions, con **acceso a internet limitado por firewall** y **acceso de solo lectura** al repo |
| **Ramas** | Solo crea y hace push a ramas que empiezan por **`copilot/`**. Las protecciones de rama y los checks obligatorios siguen aplicando |
| **Permisos** | Solo responde a usuarios con **permiso de escritura**; los comentarios de los demás se ignoran |
| **Workflows** | Los workflows de Actions de sus PRs **no se ejecutan** hasta que alguien con escritura pulsa **"Approve and run workflows"** |
| **Aprobación del PR** | **Quien pidió el PR no puede aprobarlo**, así que las aprobaciones obligatorias se mantienen |
| **Atribución** | Todos los commits van **co-firmados** con el desarrollador que asignó la tarea |
| **Prompt injection** | Se **filtran caracteres ocultos** (como comentarios HTML) antes de pasarle el texto |
| **Secretos** | No tiene acceso a los secretos ni variables de Actions de la org o el repo; solo a los del entorno **`copilot`** |

> Learn insiste: estas medidas son una base segura, pero **debes revisar su trabajo como el de cualquier compañero**.

## Limitaciones conocidas

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/github-copilot-code-agent/2-security-risks-limitations-copilot-code-agent)

**Flujo de trabajo:**

- Solo cambia el **mismo repositorio** del issue o PR asignado.
- Su contexto se limita a ese repositorio por defecto; se puede ampliar con **MCP**.
- Abre **exactamente un PR por tarea**.
- **No puede modificar un PR que no creó él.** Para recibir feedback en otro PR, añade a Copilot como *reviewer* (code review).

**Compatibilidad:**

- **No firma los commits.** Si la rama exige commits firmados, hay que reescribir el historial antes del merge.
- Requiere **runners de GitHub Ubuntu x64**; **no admite runners self-hosted**.
- **No respeta las content exclusions**: puede ver y modificar archivos excluidos.
- **No aplica la policy "Suggestions matching public code"**; puede no mostrar referencias.
- Solo funciona con repos alojados en GitHub.
- **No puedes elegir el modelo**: lo selecciona GitHub.

## Asignar tareas y seguir su progreso

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)

### Formas de asignar trabajo

- **Asignar un issue a Copilot**: en el issue, en *Assignees*, eliges Copilot.
  - Copilot recibe el **título, la descripción y los comentarios existentes en ese momento**.
  - **No ve los comentarios posteriores del issue**: la información nueva va como comentario **en su PR**.
- Desde la lista de issues, **GitHub Projects**, **GitHub Mobile**, la **GitHub CLI** (`gh issue edit` para añadirlo como assignee) o la **API GraphQL**.
- Desde el **panel de agentes** de GitHub, Copilot Chat, tu IDE u otra herramienta con soporte MCP.

### Por API GraphQL

1. Comprueba que **`copilot-swe-agent`** aparece en `suggestedActors(capabilities: [CAN_BE_ASSIGNED])` del repositorio.
2. Obtén el ID del repositorio.
3. Crea el issue con `createIssue` (con `assigneeIds` del bot) o asigna uno existente con `replaceActorsForAssignable`.

### Qué pasa tras asignarlo

1. Añade una reacción **👀** al issue.
2. Crea una rama **`copilot/...`** y abre un **PR en borrador** vinculado al issue.
3. Arranca la sesión en GitHub Actions; en el PR aparece **"Copilot started work"**.
4. Hace push de commits y actualiza la descripción del PR con su estado.
5. Al terminar aparece **"Copilot finished work"** y te **pide revisión** (te llega una notificación).

- **Logs en vivo:** botón **View session** en el PR. Todas las sesiones, pasadas y activas, están en la página de **Agents**. Desde el visor puedes pulsar **Stop session**.

### Iterar con @copilot

- Menciona **`@copilot`** en un comentario del PR para pedir cambios.
- Solo procesa comentarios de usuarios **con permiso de escritura**.
- Confirma con 👀 en tu comentario y vuelve a aparecer "Copilot started work".

## Troubleshooting

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)

| Síntoma | Qué revisar |
|---|---|
| Copilot no aparece en **Assignees** | Plan elegible (Pro, Pro+, Business, Enterprise); que no esté deshabilitado en la org o el repo; tu página `github.com/settings/copilot/features` |
| Repo personal de una **EMU** | No está disponible: usa repos de organización |
| "Cannot create a pull request" desde Chat | Que el agente esté disponible; en el IDE menciona **`@github`** en el prompt |
| Asignaste el issue y no pasa nada | Recarga; busca la reacción 👀 y luego el PR en borrador |
| PR creado pero sin avances | Busca "Copilot started work" en el timeline y abre **View session** |
| No responde a tu comentario | Necesitas permiso de escritura y mencionar `@copilot` **en su PR** |
| Parece atascado | Las sesiones caducan a la **hora**. Reintenta desasignando y reasignando, o repitiendo el comentario |
| No se ejecutan las Actions | Pulsa **Approve and run workflows** |
| Sus pushes no pasan CI | Explica cómo compilar, testear y lanzar linters en **`.github/copilot-instructions.md`** |
| Avisos de firewall | Internet está restringido por defecto; ajusta el firewall |
| Ignora imágenes | Tamaño máximo **3 MiB** |

## Personalizar el entorno, MCP y firewall

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/github-copilot-code-agent/4-customize-extend-validate-copilot-code-agent)

### copilot-setup-steps.yml

- Archivo **`.github/workflows/copilot-setup-steps.yml`** en la **rama por defecto**.
- Debe tener **un único job llamado `copilot-setup-steps`**.
- Claves permitidas en el job: `steps`, `permissions`, `runs-on`, `container`, `services`, `snapshot`, `timeout-minutes` (**máximo 59**).
- El `fetch-depth` de `actions/checkout` se **sobrescribe** para permitir *rollback* seguro.
- Se puede ejecutar **por separado para validarlo**, y se ejecuta **automáticamente antes** de que el agente empiece.

```yaml
name: "Copilot Setup Steps"
on:
  workflow_dispatch:
  push:
    paths: [.github/workflows/copilot-setup-steps.yml]
  pull_request:
    paths: [.github/workflows/copilot-setup-steps.yml]
jobs:
  copilot-setup-steps:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
      - run: npm ci
```

- **Runners más grandes:** pon en `runs-on` la etiqueta del runner (por ejemplo, `ubuntu-4-core`). Solo Ubuntu x64; sin self-hosted.
- **Git LFS:** `with: lfs: true` en el checkout.

### Instrucciones

Si ves errores repetidos, mejora **`.github/copilot-instructions.md`**: cómo compilar, testear y validar.

### MCP en el cloud agent

- Usa tools de servidores MCP **locales o remotos**.
- Solo admite **tools**: ni *resources* ni *prompts*.
- **No admite servidores remotos que requieran OAuth.**
- **Servidores por defecto:**
  - **GitHub MCP Server**, con un token de **solo lectura limitado al repo actual** (configurable);
  - **Playwright MCP Server**, para leer, interactuar y hacer capturas de páginas accesibles dentro de su entorno (localhost).
- Los administradores del repo declaran los servidores en una **configuración JSON del repositorio**.
- Una vez configurado, el agente usa esas tools **de forma autónoma, sin pedir aprobación en cada uso**.
- Buenas prácticas:
  - revisa los servidores de terceros;
  - **prefiere tools de lectura** y permite solo las de escritura imprescindibles;
  - valida la configuración antes de guardarla.

### Firewall

- Limita internet por defecto para **reducir el riesgo de exfiltración**.
- Se puede personalizar o desactivar según la política de la organización.

## Validar su trabajo

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/github-copilot-code-agent/4-customize-extend-validate-copilot-code-agent)

- **Sigues siendo responsable** de la calidad y la seguridad.
- Ejecuta **CI (tests, linters, scanning)** en cada PR del agente. Recuerda que no corre hasta que pulsas *Approve and run workflows*.
- Revisa a mano las áreas sensibles o de alto impacto.
- Usa **rulesets** para que los PRs del agente tengan que pasar tests, scanning y linting antes del merge.
- **Etiqueta** sus PRs (por ejemplo `agent-tests`) para seguirlos y revertir rápido si hace falta.

## Uso responsable

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/github-copilot-code-agent/5-responsible-use-github-copilot-code-agent-github)

### Una buena tarea incluye

1. Una **descripción clara** del problema o del trabajo.
2. **Criterios de aceptación completos** (por ejemplo, si hacen falta tests unitarios).
3. **Pistas** sobre qué archivos hay que cambiar.

### Para mejorar su rendimiento

- custom instructions (cómo compilar, testear y validar);
- configurar el entorno;
- ajustar el firewall;
- configurar servidores MCP.

### Limitaciones de calidad

- Se ha evaluado en varios lenguajes; el **inglés** es el idioma principal.
- La calidad varía según el lenguaje.
- Puede tener sesgos.
- Puede generar código que parece correcto pero no lo es.
- Puede producir coincidencias con código público **incluso con Block activado**.

### Feedback

Con el pulgar abajo bajo una respuesta del agente, o en el foro de la comunidad.

## Qué tareas no delegar (GitHub Docs)

> Fuente: [Docs: Get the best results from Copilot cloud agent](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results)

**Encajan bien** (empieza por las más simples):

- bugs;
- cambios de interfaz;
- cobertura de tests;
- documentación;
- **accesibilidad**;
- deuda técnica.

**Hazlas tú:**

- **Complejas o amplias:**
  - refactorizaciones entre repos;
  - código legacy o dependencias que hay que entender a fondo;
  - conocimiento profundo del dominio;
  - mucha lógica de negocio;
  - cambios grandes de consistencia de diseño.
- **Sensibles o críticas:**
  - incidentes de producción;
  - seguridad;
  - **PII**;
  - autenticación;
  - respuesta a incidentes.
- **Ambiguas:** requisitos poco claros, trabajo abierto o que necesita exploración.
- **De aprendizaje:** cuando quieres entender el problema a fondo tú mismo.

## Iterar e instrucciones (GitHub Docs)

> Fuente: [Docs: Get the best results from Copilot cloud agent](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results)

- **Rutas en el issue:** son **opcionales**, porque el agente tiene búsqueda semántica de código. El issue es su prompt.
- **Feedback en lote:** agrupa varios comentarios con **"Start a review"** en lugar de comentarios sueltos. Solo actúa ante usuarios con escritura.
- **Mantenimiento del PR:** puede **resolver conflictos de merge** y mantiene actualizados el título y la descripción.
- **Instrucciones que lee:**
  - `.github/copilot-instructions.md`;
  - `.github/instructions/**/*.instructions.md`;
  - `**/AGENTS.md`, `/CLAUDE.md` y `/GEMINI.md`.
  - Las **del repositorio tienen prioridad sobre las de la organización**.
- **Custom agents** ("agent profiles" en Markdown): **heredan las tools MCP del repo** por defecto, pero se pueden **restringir**.

## Trampas típicas del examen

- **Content exclusions no aplica** al cloud agent, y la policy de código público tampoco.
- Quien **pidió** el PR **no puede aprobarlo**; los workflows necesitan **Approve and run workflows**.
- Ramas **`copilot/`** solamente; nunca la rama por defecto.
- **Un PR por tarea**, y no toca PRs que no creó él.
- Información nueva → **comentario con @copilot en su PR**, no en el issue.
- `copilot-setup-steps.yml`: **un solo job `copilot-setup-steps`**, timeout **≤ 59** minutos, **sin runners self-hosted**.
- MCP en el cloud agent: **solo tools**, **sin OAuth remoto**, y usa las tools **sin pedir aprobación**.
- Coste: **Actions + uso de modelos**.
