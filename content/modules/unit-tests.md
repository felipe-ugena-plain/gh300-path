# Tests unitarios con GitHub Copilot

Basado en el módulo oficial **[Develop unit tests using GitHub Copilot tools](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/)** (GitHub Copilot Fundamentals, parte 1), con ejemplos en C# y .NET en VS Code. Cubre la parte de tests del dominio **Improve developer productivity**: generar tests, casos límite, *assertions* y corregir tests.

Objetivos del módulo oficial:

- crear tests unitarios con Copilot en VS Code;
- crear tests para casos límite y condiciones concretas;
- montar un proyecto de tests con .NET SDK y C# Dev Kit, y comprobar que compila y se ejecuta.

## El entorno de tests en VS Code

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/2-examine-visual-studio-code-support-unit-tests)

- **Requisitos:** .NET 8 SDK o superior, la extensión **C# Dev Kit** y un framework de tests.
- **Test Explorer:**
  - icono del **matraz** en la barra de actividades;
  - botones verdes de *play* junto a clases y métodos (Run Test / Debug Test).
- **Comandos:** `Test: Run All Tests`, `Test: Debug Failed Tests`, `Test: Show Output`.
- **Frameworks:** **xUnit, NUnit y MSTest**. Para crear el proyecto: paleta → **.NET: New Project…** → *xUnit Test Project*.
- **Referenciar el proyecto a probar:** `dotnet add <test.csproj> reference <proyecto.csproj>`.
- **Flujo en tres fases:**
  1. preparar el entorno;
  2. generar tests con **Copilot Chat**;
  3. ejecutarlos y mantenerlos con Test Explorer, usando Copilot para ampliar la cobertura y arreglar fallos.

## Generar tests desde la vista de Chat

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/3-generate-unit-tests-chat-view)

- **Abrir el Chat:** **Ctrl+Alt+I** / **Cmd+Alt+I**.
- **Opciones de la sesión:**
  - destino *Local*;
  - agente **Ask, Plan o Agent**;
  - nivel de permisos **Default Approvals, Bypass Approvals o Autopilot**.
  - **Recomendado: Agent + Default Approvals.**
- **Ask (opcional):** analiza sin cambiar archivos. Por ejemplo, "¿qué casos límite tiene `CalculateDiscount`?", con `#selection` o arrastrando el archivo.
- **`/setupTests`** (en Agent): instala paquetes, crea el proyecto de tests y recomienda extensiones. Para proyectos **sin tests**.
- **`/tests`:**
  - archivo entero: *"/tests Generate unit tests for the methods in this file. Include success, failure, and edge cases."*;
  - selección: *"/tests Generate unit tests for the selected method…"*;
  - revisas el diff y eliges **Keep** o **Undo**.
- **En lenguaje natural:** *"Write unit tests for CalculateDiscount, including edge cases for negative values and zero. **Run the tests after writing them.**"* Si le pides que los ejecute, detecta y corrige fallos obvios.
- **Contexto:**
  - botón **Add Context** (archivos, carpetas, símbolos, selección) o arrastrar y soltar;
  - `#selection`, `#codebase`, `#editor`;
  - Markdown externo con las convenciones de testing.
- **Custom instructions para tests:**
  - archivo `*.instructions.md` con `applyTo: tests/**`;
  - puede fijar el framework (xUnit en vez de NUnit), la nomenclatura, la estructura **Arrange-Act-Assert** y los tests parametrizados para valores límite;
  - **haz commit** para compartirlo con el equipo.
- **El agente detecta el framework y el estilo existentes.**
- **Advertencia:** los tests generados pueden no cubrir todos los escenarios. Sigue haciendo falta revisión.

## Planificar y automatizar con Plan y Agent

> Fuente: [Learn, unidad 4](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/4-plan-automate-tests-using-agents)

| Agente | Qué hace |
|---|---|
| **Ask** | Análisis y preguntas en solo lectura |
| **Plan** | Plan paso a paso **que revisas antes de implementar** |
| **Agent** | Programa de forma autónoma en varios archivos: genera los tests, **los ejecuta e itera** sobre los fallos |

- Puedes cambiar de agente en cualquier momento. Una sola tarea puede consumir **varias premium requests**, según su complejidad, los pasos y el modelo.

**Plan:**

1. Selecciona Plan o escribe `/plan …`, por ejemplo: *"I need unit tests for the methods in the Calculator class. Use xUnit…"*.
2. Responde a sus preguntas aclaratorias (framework, nomenclatura, dependencias).
3. Revisa el plan: resumen, pasos, verificación y decisiones.
4. **Hand off**: implementa en la misma sesión, en una sesión en segundo plano o en la nube, o abre el plan en el editor.

**Agent:**

1. Opcionalmente, **limita las tools** con el icono de Tools (edición de archivos, terminal para `dotnet test`...).
2. Escribe el prompt.
3. **Confirma o rechaza** las tools y los comandos de terminal.
4. Revisa los cambios y decide si los mantienes o los descartas.

**Cuál elegir:**

- **Plan primero:** hay ambigüedad, varios archivos o convenciones que confirmar. El plan funciona como un **"contrato revisable"**.
- **Agent directo:** tarea bien definida.
- **Plan y luego Agent:** el máximo control del alcance.

## Ampliar y arreglar tests

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/5-extend-fix-tests-using-github-copilot)

- **Ghost text para ampliar:**
  - abre un archivo con **uno o dos tests completos**, sitúate al final, pulsa Enter y escribe un método o un comentario. Por ejemplo: `// Test that ProcessOrder throws when the order total is negative`;
  - **Tab** acepta y **Esc** descarta;
  - funciona mejor si el archivo **muestra el patrón** (Arrange-Act-Assert), el código a probar es accesible (`using`) y el comentario **describe el escenario**.
- **Fix Test Failure** (icono de destellos en **Test Explorer**): abre un chat con el test que falla y su salida, y propone un arreglo. **Puede cambiar el código de la aplicación, el del test o ambos.** Después Keep o Undo, y vuelves a ejecutar.
- **`/fixTestFailure`** en el Chat: cuando necesitas **más contexto** o hay **varios fallos**.
- **Agent:** *"Run the xUnit tests… If any tests fail, propose and apply fixes, then rerun the tests until they pass."*

| Situación | Herramienta |
|---|---|
| Añadir casos a un archivo que ya muestra el patrón | **Ghost text** |
| Un test que falla, arreglo rápido | **Fix Test Failure** en Test Explorer |
| Varios fallos o más contexto | **`/fixTestFailure`** |
| Ejecutar, diagnosticar y arreglar en varios archivos | **Agent** |

## Patrones de testing con Copilot

> Fuentes: [Learn, unidad 3](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/3-generate-unit-tests-chat-view) y [unidad 4](https://learn.microsoft.com/training/modules/develop-unit-tests-using-github-copilot-tools/4-plan-automate-tests-using-agents)

- **TDD (red → green → refactor):**
  1. pide a Copilot un test que **falle** a partir del requisito y revísalo;
  2. pide la **implementación mínima** para que pase;
  3. **refactoriza** con los tests en verde.
- **Tests parametrizados (*table-driven*):** di el mecanismo del framework (por ejemplo `[Theory]` + `[InlineData]` en xUnit, o `@pytest.mark.parametrize`) y da la **tabla de casos** (entradas y resultado esperado).
- **Given/When/Then antes de implementar:**
  - usa **Ask o Plan** para que proponga los escenarios a partir de los criterios de aceptación;
  - revísalos;
  - después pasa a Agent.
- **Tests inestables (*flaky*):** no los reintentes ni los desactives sin más. Busca el **no determinismo**: reloj, aleatoriedad, orden, red o estado compartido. Hazlos deterministas (reloj simulado, semilla, aislar dependencias) y pide a Copilot que te ayude a encontrar la causa.
- **Cobertura ≠ calidad:** mucha cobertura con aserciones débiles no prueba nada. Revisa **qué** se comprueba.

## Trampas típicas del examen

- Proyecto sin tests → **`/setupTests`**. Generar tests → **`/tests`**. Arreglar fallos → **Fix Test Failure** o **`/fixTestFailure`**.
- **Fix Test Failure puede cambiar también el código de la aplicación**: revisa antes de aceptar.
- Pedir **"run the tests after writing them"** permite al agente corregir fallos obvios.
- Convenciones de tests compartidas → `*.instructions.md` con `applyTo: tests/**`, versionado en el repo.
- Tarea ambigua → **Plan** primero; tarea clara → **Agent**.
