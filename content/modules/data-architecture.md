# Datos y arquitectura de Copilot

Dominio **Understand GitHub Copilot data and architecture (10–15%)**. Se basa en las unidades 3, 4 y 5 del módulo oficial **[Introduction to prompt engineering with GitHub Copilot](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/)**, completadas con el [GitHub Copilot Trust Center](https://copilot.github.trust.page) y GitHub Docs.

## El flujo de un prompt, paso a paso

> Fuente: [Learn, unidad 3: user prompt process flow](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/3-github-copilot-user-prompt-process-flow)

### Entrada (*inbound*)

1. **Secure prompt transmission and context gathering**
   - El prompt (un mensaje de chat o un comentario en lenguaje natural) viaja por **HTTPS** a los servidores de Copilot.
   - A la vez se recoge el contexto:
     - el código **antes y después del cursor**;
     - el **nombre y el tipo del archivo**;
     - las **pestañas abiertas** cercanas;
     - la **estructura del proyecto** y las rutas;
     - los **lenguajes y frameworks**;
     - el preprocesado **Fill-in-the-Middle (FIM)**.
2. **Proxy filter**
   - El prompt construido pasa por un **proxy en un tenant de Microsoft Azure propiedad de GitHub**.
   - **Bloquea los intentos de "hackear" el prompt** o de extraer cómo genera el modelo sus sugerencias.
3. **Toxicity filtering**
   - Filtros de contenido **antes** de extraer la intención y generar código.
   - Bloquean **discurso de odio**, contenido ofensivo o inapropiado y **datos personales** (nombres, direcciones, números de identificación).
4. **Code generation with LLM**
   - El modelo genera la sugerencia a partir del prompt filtrado y del contexto.

### Salida (*outbound*)

5. **Post-processing and response validation**
   - El filtro de toxicidad **vuelve a revisar lo generado**.
   - El proxy comprueba la **calidad del código**: vulnerabilidades como **XSS** o **inyección SQL**.
   - Si el administrador lo activa, el filtro de **código público** **trunca o descarta** las sugerencias de **más de unos 150 caracteres** que coinciden con código público de GitHub.
   - Lo que no pasa los filtros **se trunca o se descarta**.
6. **Suggestion delivery and feedback loop initiation**
   - **Solo llegan al usuario las respuestas que pasan todos los filtros.**
   - Tus acciones (**aceptar, modificar o rechazar**) sirven a Copilot para aprender y mejorar.
7. **Repeat for subsequent prompts**
   - El proceso se repite con cada prompt; la interacción acumulada refina su comprensión.

> Memoriza el orden: **transmisión segura + contexto → proxy → toxicidad → LLM → post-procesado (toxicidad, calidad, código público) → entrega + feedback → repetir**.

## Qué datos se guardan y cuánto tiempo

> Fuentes: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/4-github-copilot-data) · [GitHub Copilot Trust Center](https://copilot.github.trust.page)

| Superficie (Business y Enterprise) | Prompts y sugerencias |
|---|---|
| **Completions en el editor** | **No se conservan**: se descartan al devolver la sugerencia |
| **Copilot Chat en el editor** y **Copilot CLI** | **No se conservan** por defecto |
| **Copilot en GitHub.com** y **GitHub Mobile** | Se conservan **hasta 28 días** por defecto |

- **Entrenamiento:**
  - los datos de **Business y Enterprise no se usan para entrenar** los modelos base (excluidos por defecto);
  - los **usuarios individuales** pueden decidir si GitHub recoge y usa sus prompts y sugerencias.
- **Datos de uso** (telemetría de interacción): se conservan más tiempo que los prompts. Consulta el plazo vigente en el Trust Center.
- **Diferencias del Chat frente a las completions:**
  - **Formatting**: respuestas formateadas en la ventana de chat;
  - **User engagement**: preguntas de seguimiento, con historial para mantener el contexto;
  - **Data retention**: depende de la superficie, según la tabla.

## Ventana de contexto y sus límites

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/4-github-copilot-data)

- Learn da cifras orientativas, que **varían con cada versión y modelo**:
  - las completions consideran unas **200–500 líneas** o unos miles de tokens;
  - el Chat, una ventana mayor.
- **Consecuencia práctica:** Copilot **no ve todo el repositorio a la vez**.
  - Divide los problemas complejos en **consultas más pequeñas**.
  - Aporta **solo los fragmentos relevantes** (selección, `#file`).
  - Usa **indexación**, `#codebase` o Spaces para que recupere lo relevante.

## Los LLMs de Copilot

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/introduction-prompt-engineering-with-github-copilot/5-github-copilot-large-language-models)

- Un **LLM** está diseñado y entrenado para **entender, generar y manipular lenguaje**, con **enormes volúmenes de texto** de fuentes diversas y **millones o miles de millones de parámetros**.
- Copilot usa LLMs para dar **sugerencias conscientes del contexto**: el archivo actual y **los otros archivos y pestañas abiertos**.
- **Fine-tuning:** adaptar un modelo preentrenado (**source model**) a una tarea con un **conjunto de datos más pequeño** (**target dataset**).
  - El **full fine-tuning** reentrena toda la red: **lento y costoso**.
  - **LoRA (Low-Rank Adaptation)**, el método que usó GitHub, **añade pequeñas partes entrenables a cada capa** sin cambiar el modelo original. Ahorra tiempo y recursos y, según Learn, supera a otros métodos como *adapters* y *prefix-tuning*.
- Hoy Copilot admite **modelos de varios proveedores**; los disponibles dependen del plan y de las policies.

## Limitaciones derivadas de la arquitectura

> Fuentes: [GitHub Docs: uso responsable](https://docs.github.com/en/copilot/responsible-use) · [Learn: casos de uso](https://learn.microsoft.com/training/modules/developer-use-cases-for-ai-with-github-copilot/5-understand-limitations-measure-impact)

- **Contexto limitado:** puede ignorar partes del proyecto que no estén en contexto.
- **Fecha de corte** del entrenamiento: APIs o versiones desactualizadas.
- **No determinista:** el mismo prompt puede dar resultados distintos.
- **Calidad desigual** según el lenguaje; peor en tecnologías **nicho o muy nuevas**.
- **No ejecuta el código** para validar una sugerencia inline. Los filtros revisan patrones, no garantizan que funcione.

## Trampas típicas del examen

- El **proxy** está en un **tenant de Azure propiedad de GitHub** y bloquea el **prompt hacking**.
- La toxicidad se filtra **dos veces**: antes de generar y en el post-procesado.
- La **calidad del código** (XSS, inyección SQL) y el **código público (~150 caracteres)** se revisan en el **post-procesado**.
- Retención en Business: **editor y CLI = no se conserva**; **GitHub.com y Mobile = 28 días**.
- **LoRA** = añadir partes entrenables pequeñas sin cambiar el modelo base.
- FIM = **Fill-in-the-Middle**: el código **antes y después** del cursor.
