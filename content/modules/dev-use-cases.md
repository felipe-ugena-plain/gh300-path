# Casos de uso de la IA para desarrolladores

Basado en el módulo oficial **[Developer use cases for AI with GitHub Copilot](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/)** (GitHub Copilot Fundamentals, parte 1). Es el dominio **Improve developer productivity with GitHub Copilot (10–15%)**.

Objetivos del módulo oficial:

- cómo se integra Copilot en el flujo de trabajo y se adapta a las preferencias del desarrollador;
- su impacto en cada etapa del ciclo de vida del software (SDLC);
- sus limitaciones y cómo medir su impacto.

## Dónde gana productividad

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/2-boost-developer-productivity)

| Caso | Cómo ayuda |
|---|---|
| **Aprender lenguajes o frameworks nuevos** | Sugerencias que muestran funciones y librerías desconocidas; parámetros de API en el editor. Ejemplo: un proyecto en Go y la opción **"Explain this"** del menú contextual |
| **Menos cambios de contexto** | Ayuda en el IDE en lugar de buscar en internet; referencias rápidas de APIs; autocompletado de patrones repetitivos |
| **Documentación** | Comentarios en secciones complejas; descripciones de funciones con parámetros y retorno; **generar el README** a partir del código; consistencia |
| **Automatizar lo aburrido** | *Boilerplate* (APIs REST, clases), **datos de prueba**, tests unitarios, **traducción entre lenguajes** y refactorización |
| **Boilerplate avanzado** | Esquemas de base de datos y ORM, *scaffolding* de endpoints, configuración por entorno, *fixtures* y *mocks* |
| **De la historia de usuario al código** | Una historia → lógica de backend, cambios de base de datos, documentación de API y frontend básico |
| **PRs más rápidos** | Código listo para PR, comprobaciones antes de enviar, borradores de comentarios, alternativas rápidas y **resolución de conflictos de merge** |
| **Flujos orquestados** | Patrón multiagente: **draft**, **review**, **documentation** y **test agent** |
| **Completado personalizado** | Aprende tus patrones y tu estilo con el uso |

### Consumo orientativo de premium requests (PRU) según Learn

- *Boilerplate* simple: **1–2**.
- *Scaffolding* de proyecto completo: **3–5**.
- Cada borrador de refactor en un PR: **2–3**.
- Cada *handoff* entre agentes: **~1** (un flujo draft–review cuesta ~2–3).
- Razonamiento premium: suele **duplicar** el consumo (**~4+** por petición).

## Adaptación a las preferencias del desarrollador

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/3-align-with-developer-preferences)

- **Generar y completar código:** varias sugerencias en casos ambiguos; idioms y buenas prácticas de cada lenguaje.
- **Tests y documentación:** casos de test con casos límite, esqueletos de documentación, convertir comentarios breves en explicaciones detalladas.
- **Refactorizar:** reconocer patrones, **sintaxis moderna** (por ejemplo, ECMAScript), coherencia con el estilo existente.
- **Depurar** (sin ser un depurador completo): explicar errores, generar *logs*, sugerir casos de test.
- **Ciencia de datos:** funciones estadísticas, visualización (Matplotlib, Seaborn, Plotly), preprocesado (valores ausentes, *encoding*, escalado), evaluación de modelos.
- **Flujos ágiles:**
  - asistencia nativa en el IDE con **configuración mínima** ("it just works");
  - tareas completas de principio a fin;
  - buenas prácticas incorporadas.

## Copilot en cada etapa del SDLC

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/4-ai-software-development-lifecycle)

| Etapa | Cómo ayuda |
|---|---|
| **Requirement analysis** | **No recoge requisitos**, pero los convierte en código inicial: prototipos rápidos, historias de usuario a clases o funciones, diseño de APIs |
| **Design & development** | Donde **"truly shines"**: boilerplate, patrones de diseño, optimización y **traducción entre lenguajes** |
| **Testing & QA** | Tests unitarios, **datos de prueba**, **casos límite**, **aserciones**; arquitectura de suites, pipelines de CI, *quality gates*, pruebas de rendimiento |
| **Deployment** | **No interviene directamente**, pero genera configuraciones por entorno, scripts y documentación de despliegue |
| **Maintenance & support** | Proponer correcciones de bugs, refactorizar, sincronizar documentación y **entender código legacy** |

## Limitaciones

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/5-understand-limitations-measure-impact)

- **Calidad y corrección:** errores, código que no cumple los requisitos, problemas de seguridad, contexto malinterpretado.
- **Depende del lenguaje y el framework:** menos precisión en tecnologías **nicho o muy nuevas**.
- **Depende de los datos de entrenamiento:** sesgos, prácticas **desactualizadas**, debate sobre *copyright*.
- **Problemas complejos:** flojo en **decisiones de arquitectura de alto nivel**; no sustituye la creatividad humana ante problemas nuevos.

## Medir el impacto

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/5-understand-limitations-measure-impact)

- **API REST de métricas de uso:** métricas diarias de sugerencias, aceptaciones, usuarios activos y desglose por editor y lenguaje, por organización, enterprise o equipo.
  - Learn muestra los endpoints `…/copilot/usage`; la versión actual de GitHub Docs es la **API de Copilot metrics**.
- **Métricas de la fase de evaluación:**
  - **Average Daily Active Users**;
  - **Total Acceptance Rate**;
  - **Lines of Code Accepted**.
- **Marco en cuatro fases:**
  1. **Evaluation**: indicadores tempranos como la satisfacción y las tareas completadas;
  2. **Adoption**: productividad, habilitación y formación;
  3. **Optimization**: objetivos como reducir el *time-to-market* o mejorar la calidad;
  4. **Sustained efficiency**: seguimiento continuo.
- **GitHub Copilot Developer Survey:**
  - **corta**: cada **dos semanas** como mucho (satisfacción, problemas, tiempo ahorrado). Por ejemplo: *"How would you feel if you could no longer use GitHub Copilot?"*;
  - **larga**: no más de **una vez cada cuatro semanas**, idealmente al final de las fases de evaluación y adopción (dinámica de equipo, *code reviews*, tiempo hasta producción);
  - respuestas **anónimas**; seguir tendencias en herramientas de BI.

### Métricas de uso de Copilot (GitHub Docs)

> Fuente: [Docs: Copilot usage metrics](https://docs.github.com/en/copilot/concepts/copilot-usage-metrics/copilot-metrics)

- **Qué miden:**
  - adopción;
  - uso por función (*engagement*);
  - **tasa de aceptación**;
  - **líneas de código** sugeridas, añadidas o borradas;
  - **ciclo de vida de los PR** (creación, merge, tiempo hasta el merge, revisiones);
  - cohortes;
  - **repository insights**.
- **Dónde:** dashboards (usage, code generation, impact, repository insights) y las **APIs de métricas** (y exportaciones NDJSON), por enterprise u organización.
- **Qué no miden:** la **asignación de licencias**. Para eso está la **API de gestión de usuarios de Copilot**.
- **Retraso:** los datos de un día están disponibles en **dos días UTC completos**.
- **Cuidado al interpretarlas:**
  - las métricas de varias organizaciones **se solapan**: **no las sumes** para sacar el total de la enterprise;
  - las comparaciones muestran **asociación, no causalidad**;
  - el detalle por IDE requiere **telemetría activada**.

## Trampas típicas del examen

- Copilot **no recoge requisitos** y **no despliega**: ayuda en esas fases, pero no las ejecuta.
- La etapa donde más brilla: **design & development**.
- Entender código legacy → **maintenance & support**.
- Limitación clave: **decisiones de arquitectura** y tecnologías **muy nuevas o nicho**.
- Métricas: **usuarios activos diarios**, **tasa de aceptación** y **líneas aceptadas**, más encuestas.
