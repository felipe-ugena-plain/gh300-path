# Gestión y personalización en la organización

Basado en el módulo oficial **[Management and customization considerations with GitHub Copilot](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/)** (GitHub Copilot Fundamentals, parte 1), completado con GitHub Docs para policies, audit log y REST API. Cubre *"Manage organization-wide settings and policies"* y parte del dominio de privacidad.

Objetivos del módulo oficial:

- conocer los planes y sus funciones de gestión y personalización;
- las protecciones contractuales y el bloqueo de código público coincidente;
- gestionar content exclusions;
- reconocer los problemas habituales y sus soluciones.

## Planes: qué se puede gestionar

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/2-explore-github-copilot-plans-associated-management-customization-features)

| Función | Free / Pro | Business | Enterprise |
|---|:-:|:-:|:-:|
| Filtro de código público | ✓ | ✓ | ✓ |
| Gestión de usuarios | ✗ | ✓ | ✓ |
| **Datos excluidos del entrenamiento por defecto** | ✗ | ✓ | ✓ |
| Seguridad empresarial | ✗ | ✓ | ✓ |
| **Indemnización de IP** | ✗ | ✓ | ✓ |
| **Content exclusions** | ✗ | ✓ | ✓ |
| SAML SSO | ✗ | ✓ | ✓ |
| Métricas de uso | ✗ | ✓ | ✓ |
| **Requiere GitHub Enterprise Cloud** | ✗ | ✗ | ✓ |
| Chat adaptado a tu código privado | ✗ | ✗ | ✓ |
| **Knowledge bases** en el chat | ✗ | ✗ | ✓ |

- **Para elegir plan**, Learn destaca:
  - **solo Business y Enterprise** tienen controles de privacidad robustos (excluir archivos, **audit logs detallados**, indemnización de IP);
  - permiten **policies a nivel de organización**;
  - los usuarios **individuales** pueden decidir si GitHub recoge y conserva sus prompts y sugerencias.
- **Cifras de Learn:**
  - Free incluye **2.000 completados al mes** y una asignación de AI credits;
  - los **estudiantes verificados** tienen **Copilot Student** gratis;
  - **profesores** y **mantenedores de proyectos open source populares** pueden tener **Copilot Pro** gratis.

## Protecciones contractuales y código público

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/3-github-copilot-contractual-protections-disabling-matching-public-code)

- **Indemnización de IP** (Business y Enterprise): si una sugerencia se reclama como infracción de propiedad intelectual de terceros, **GitHub asume la responsabilidad legal**.
  - **Condición:** el ajuste **Matching public code** debe estar en **Block**.
- **Data Protection Agreement (DPA):** las medidas de protección de datos y el cumplimiento normativo.
- **GitHub Copilot Trust Center:** seguridad, privacidad, cumplimiento y propiedad intelectual.

### Suggestions matching public code

- Filtra sugerencias que coinciden con código público (alrededor de **150 caracteres**, según el flujo de procesamiento). Reduce el riesgo de código no seguro o con problemas de licencia.

| Ámbito | Cómo |
|---|---|
| **Organización o enterprise** (Business/Enterprise) | Foto de perfil → Your organizations/enterprises → **Settings → Copilot → Features → Privacy → Suggestions matching public code → Block → Save**. Es **obligatorio para la indemnización** |
| **Individual de pago propio** (Free, Pro, Pro+) | Foto de perfil → Settings → Copilot → Features → Privacy → **Allow o Block**. **Se aplica al instante** |
| **Seat asignado por la organización** | El ajuste aparece **bloqueado** y refleja la policy de la organización |

## Content exclusions

> Fuentes: [Learn, unidad 4](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/4-manage-content-exclusions) y [unidad 5](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/5-troubleshoot-common-issues-with-github-copilot)

- **Quién las configura:** administradores del repositorio y propietarios de la organización (y de la enterprise, según GitHub Docs).
- **Dónde:**
  - **Repositorio:** Settings → Code & automation → **Copilot** → *Repositories and paths to exclude*;
  - **Organización:** Settings de la org → **Copilot → Content exclusion**.
- **A quién se aplican:** a los miembros con **Copilot Business o Enterprise** de la organización que las configura. **Las personas de fuera** que puedan ver los archivos **no** quedan afectadas.
- **Efecto:**
  - no hay completado de código en los archivos excluidos;
  - su contenido no se usa para completar en otros archivos;
  - su contenido no se usa en las respuestas de Copilot Chat.
- **Efecto secundario:** menos contexto. Si excluyes un archivo de configuración crítico, Copilot puede dejar de sugerir el código que depende de él.
- **Limitaciones según Learn:**
  - en VS Code y Visual Studio **no se aplican al preguntar con el participant `@github`**;
  - Copilot puede seguir usando **información semántica** (tipos, *hover*) de un archivo excluido si el IDE la aporta a través de un archivo no excluido.
- **Limitaciones según GitHub Docs:** el **cloud agent** y el **agent mode** del IDE tampoco las respetan. El soporte cambia con frecuencia: revisa la documentación antes del examen.
- **Propagación:** **hasta 30 minutos** en IDEs con los ajustes ya cargados. Recarga los ajustes o la ventana.
- **Cómo comprobarlo:** el icono de Copilot en la barra de estado aparece **con una línea diagonal**. Al pasar el ratón te dice si lo desactivó la organización o el repositorio.

Sintaxis (GitHub Docs):

```yaml
# Repositorio: lista de rutas
- "/scripts/**"
- "secrets.json"
# Organización: por repositorio ("*" = todos)
"*":
  - "**/.env"
octo-repo:
  - "/src/some-dir/kernel.rs"
```

## Problemas habituales

> Fuente: [Learn, unidad 5](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/5-troubleshoot-common-issues-with-github-copilot)

| Problema | Causa | Solución |
|---|---|---|
| **No aparecen sugerencias** | Sin conexión estable | Comprobar la conectividad |
| | **Extensión desactualizada** | Actualizarla |
| | IDE incompatible o mal configurado | Verificar la compatibilidad |
| | **Content exclusion** | Revisar los ajustes de exclusión |
| **La exclusión no funciona** | Retraso de hasta 30 minutos | Recargar los ajustes en el IDE |
| | Alcance: solo miembros de esa organización | Comprobar quién la tiene aplicada |
| | Función no compatible (por ejemplo, Chat en algunos IDEs) | Tenerlo en cuenta en el flujo de trabajo |
| **Sugerencias poco útiles** | Falta de contexto | Comentarios descriptivos y nombres con significado; **Ctrl+Enter** en VS Code para ver más sugerencias; prompts más largos o detallados |

## Policies, audit log y API

> Fuentes: [GitHub Docs: policies](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies) · [Audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/review-activity/review-audit-logs) · [REST API](https://docs.github.com/en/rest/copilot/copilot-user-management)

- **Policies:**
  - las de **enterprise** mandan sobre las de organización;
  - controlan funciones (Chat, CLI, cloud agent, code review, MCP, previews), **modelos** y el filtro de código público, **en los IDEs y en GitHub.com**.
- **Audit log:**
  - eventos administrativos `copilot.*` (policies, seats, exclusiones);
  - filtra con `action:copilot`, por ejemplo `action:copilot.cfb_seat_assignment_created`;
  - la actividad de los agentes se busca con `actor:Copilot`;
  - **conserva los eventos 180 días**;
  - **no registra prompts ni respuestas**, porque no incluye los datos de sesión del cliente.
- **Policies de cliente:** la **Copilot app** y la **Copilot CLI** tienen policies **separadas e independientes**: puedes permitir una sin permitir la otra.
- **REST API:**
  - `GET /orgs/{org}/copilot/billing/seats`;
  - `POST`/`DELETE /orgs/{org}/copilot/billing/selected_users` (y `selected_teams`);
  - un seat retirado queda en **pending cancellation** hasta el final del ciclo de facturación.

### Knowledge bases: retiradas

> Fuente: [GitHub Changelog: sunset de knowledge bases](https://github.blog/changelog/2025-08-20-sunset-notice-copilot-knowledge-bases/)

- Las **knowledge bases** de Copilot Enterprise (documentación Markdown de varios repos como contexto del chat) se **retiraron el 1 de noviembre de 2025**.
- Las **sustituyen los Copilot Spaces**, y GitHub ofreció una conversión de knowledge bases a Spaces.
- Learn y muchos mocks todavía las mencionan. Si una pregunta las nombra, piensa en **contexto curado para el chat**, que hoy se hace con Spaces.

## Trampas típicas del examen

- **Indemnización de IP** = Business/Enterprise **y** código público en **Block**.
- **Content exclusions** = Business/Enterprise. Solo afectan a los miembros de **esa** organización.
- Exclusión recién creada que "no funciona" → **hasta 30 minutos**; recargar.
- Icono **con línea diagonal** → archivo excluido.
- **Knowledge bases** y personalización con el código privado → **Enterprise**.
- Seat de la organización → el ajuste de código público está **bloqueado** por la policy.
