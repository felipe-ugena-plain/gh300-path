# Copilot Spaces

Basado en el módulo oficial **[Introduction to Copilot Spaces](https://learn.microsoft.com/training/modules/introduction-copilot-spaces/)** (GitHub Copilot Fundamentals, parte 1). Cubre el punto del temario *"Utilize Spaces, Spark, Pull Request summaries…"*.

Objetivos del módulo oficial:

- explicar qué son los Spaces y cuándo usarlos en lugar del Chat general;
- crear, configurar e iterar un Space con contexto e instrucciones;
- aplicar buenas prácticas para obtener respuestas fundamentadas dentro de los límites de contexto del modelo.

## Qué es un Space y cuándo usarlo

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/introduction-copilot-spaces/2-create-first-space)

- Un Space es un **espacio de trabajo reutilizable** donde Copilot trabaja **dentro de un alcance claramente definido**: el contexto que tú eliges más unas instrucciones.
- **Frente al Chat general:** el Chat responde con el contexto del momento. Un Space **fija y comparte** un conjunto curado de fuentes sobre un tema o tarea, por ejemplo onboarding de un servicio, runbooks o una arquitectura.
- Caso típico del ejercicio de Learn: **democratizar el conocimiento tribal**, lo que "solo sabe la gente veterana".

## Crear un Space

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/introduction-copilot-spaces/2-create-first-space)

1. Ve a **`https://github.com/copilot/spaces`** → **Create space**.
2. **Nombre.**
3. **Propietario:** tú o una **organización** a la que perteneces. Los Spaces de organización se comparten con el **modelo de permisos de GitHub**.
4. **Descripción** (opcional). **No afecta a las respuestas** de Copilot.
5. **Save**. Para cambiar nombre o descripción, **Edit**.

### Tipos de contexto

| Contexto | Qué es |
|---|---|
| **Instructions** | Texto libre: en qué debe centrarse Copilot, sus áreas de experiencia, qué tareas ayuda a hacer y qué debe evitar |
| **Attach files and folders** | Archivos y carpetas de repos de GitHub: código, documentación... |
| **Link pull requests and issues** | Pegas las URLs |
| **Upload a file** | Desde tu equipo: imágenes, texto, documentos, hojas de cálculo |
| **Add text content** | Texto pegado: transcripciones, notas... |

- **Actualización:** los archivos enlazados **siempre reflejan la última versión de la rama principal** (por defecto) del repositorio. No hay que volver a subirlos.

## Compartir, descubrir y gobernar

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/introduction-copilot-spaces/3-share-discover-govern)

- **Compartir:**
  - por enlace;
  - propietario individual u organización;
  - visibilidad **privada** o **visible para la organización**;
  - colaboradores, donde esté disponible.
- **Permisos (clave para el examen):** *"Security follows GitHub's existing permissions. A Space doesn't grant new access."*
  - Un Space **no da acceso nuevo**: solo muestra contenido que cada persona **ya puede ver**.
  - Los repos, issues y PRs privados solo aparecen en las respuestas de quien tiene permiso en el repo.
- **Que se encuentre:**
  - título claro (por ejemplo "ServiceName—Onboarding Helper");
  - descripción de 1–2 frases con alcance, público y resultados esperados;
  - nombres consistentes;
  - anunciarlo en el canal o catálogo de la organización.
- **Gobierno:**
  - un **responsable** del Space;
  - una nota "How to use this Space" al inicio de las instrucciones;
  - **1–3 ejemplos canónicos** de buena respuesta;
  - **revisión periódica** (mensual o por release): validar enlaces, probar 2–3 prompts, actualizar ejemplos, eliminar fuentes ruidosas y confirmar visibilidad;
  - **dividirlo** cuando crezca más allá de una tarea.
- **Seguridad:**
  - no pegues datos sensibles en notas de texto libre: **enlaza archivos versionados**;
  - elimina material obsoleto o confidencial.

## Buenas prácticas: qué hacer y qué no

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/introduction-copilot-spaces/6-working-guide-space)

### Qué hacer

- Preguntas **acotadas a las fuentes adjuntas**, para que las respuestas estén fundamentadas.
- Un Space para **una tarea o dominio**, usando su propia terminología.
- Prompts que lleven a **resultados ejecutables y verificables**: confirma la intención, añade restricciones (formatos, rutas, secciones) y pide **referencias a las fuentes**.
- Si las respuestas se desvían: **ajusta las instrucciones**, añade **1–3 ejemplos** buenos y **elimina fuentes ruidosas**.
- Pon **primero las fuentes más importantes**: el orden puede influir en las respuestas.

### Qué no hacer

- **No menciones a personas ni a extensiones** con @: las menciones no notifican a nadie y las extensiones no se pueden invocar en un Space.
- **No esperes que busque contenido que no has incluido.**
- **No dejes que crezca sin control** ni que supere los límites de contexto del modelo. Si ves avisos de tamaño o respuestas peores, **reduce fuentes o divídelo**.
- No pegues datos sensibles en notas.

## Spaces en el IDE

> Fuente: [GitHub Docs: About Copilot Spaces](https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces)

Puedes usar un Space desde el IDE a través del **GitHub MCP Server**: el agente consulta el contexto del Space sin salir del editor.

## Spaces frente a otras funciones

| Si necesitas... | Usa |
|---|---|
| Contexto curado y compartible sobre un tema | **Copilot Spaces** |
| Reglas que se aplican siempre en un repo | **Custom instructions** (`.github/copilot-instructions.md`) |
| Una tarea reutilizable a demanda | **Prompt file** (`.github/prompts/*.prompt.md`) |
| Crear una app desde lenguaje natural | **GitHub Spark** |

## Trampas típicas del examen

- Un Space **no amplía permisos**.
- La **descripción no afecta** a las respuestas; las **instructions sí**.
- Archivos enlazados = **siempre actualizados** con la rama principal.
- Respuestas peores en un Space grande → **reducir fuentes o dividirlo**, no añadir más.
- **@menciones** en un Space: ni notifican ni invocan extensiones.
