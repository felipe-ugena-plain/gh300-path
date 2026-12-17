# Privacidad, content exclusions y salvaguardas

Dominio **Configure privacy, content exclusions, and safeguards (10–15%)**. Este dominio no tiene un módulo propio en Learn: se apoya en **GitHub Docs**, que es la fuente más actual, y en el módulo [Management and customization considerations](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/). Repasa también el módulo **Gestión y personalización** de esta app.

## Content exclusions: quién, dónde y qué efecto tienen

> Fuente: [GitHub Docs: About content exclusion](https://docs.github.com/en/copilot/concepts/context/content-exclusion)

- **Disponibles** en organizaciones con **Copilot Business o Enterprise**.
- **Quién las configura:**

| Nivel | Quién | A quién afecta |
|---|---|---|
| **Repositorio** | Administradores del repo | **Cualquier usuario de Copilot de la enterprise** que trabaje en ese repo |
| **Organización** | Propietarios de la organización | Usuarios con **seat asignado por esa organización** |
| **Enterprise** | Propietarios de la enterprise (**AI controls → Copilot → Content exclusion**) | **Todos** los usuarios de Copilot de la enterprise |

- La exclusión de repositorio solo funciona en **repos de una organización con Copilot**, no en repos personales.
- **Efectos:**
  - no hay sugerencias inline en los archivos excluidos;
  - su contenido no se usa para sugerir en otros archivos ni en las respuestas del chat;
  - **Copilot code review se salta los archivos excluidos**.
- **Datos:** el cliente envía la **URL del repositorio** para obtener la policy correcta; según Docs, esas URLs no se registran.

## Sintaxis

> Fuente: [GitHub Docs: Excluding content](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot)

- Notación **fnmatch**, **sin distinguir mayúsculas y minúsculas**.
- Una ruta por línea; `#` para comentarios.

**Repositorio** (Settings → Copilot → Content exclusion):

```yaml
- "/src/some-dir/kernel.rs"   # este archivo, en este repo
- "secrets.json"              # archivos con este nombre, en cualquier carpeta
- "secret*"                   # nombres que empiezan por "secret"
- "*.cfg"                     # nombres que terminan en ".cfg"
- "/scripts/**"               # todo lo que hay en /scripts o por debajo
```

**Organización o enterprise:** con claves de repositorio.

```yaml
"*":                                  # cualquier repo (Git o no)
  - "**/.env"
octo-repo:
  - "/src/some-dir/kernel.rs"
https://github.com/primer/react.git:
  - "secrets.json"
git@github.com:*/copilot:
  - "/__tests__/**"
```

- Las referencias a repos admiten `https://`, `git://`, `ssh://` y `user@host:path`. **Coinciden con independencia de cómo se clonó el repo.** Se ignoran `user@` y `:port`.
- Funciona también con **Azure DevOps** (dev.azure.com y visualstudio.com).
- Ojo: `/` al principio = ruta **desde la raíz**. Sin `/` = **ese nombre en cualquier lugar**.

## Limitaciones de las content exclusions

> Fuentes: [Docs: About content exclusion](https://docs.github.com/en/copilot/concepts/context/content-exclusion) · [Docs: Excluding content](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot) · [Docs: Troubleshooting](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues) · [Learn](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/4-manage-content-exclusions) · [Learn: cloud agent](https://learn.microsoft.com/training/modules/github-copilot-code-agent/2-security-risks-limitations-copilot-code-agent)

- **Modos Edit y Agent** de Copilot Chat en VS Code y otros editores: **no admitidos** según la tabla de Docs.
- **Agentes del IDE, Copilot CLI y la Copilot app:** las exclusiones **bloquean el acceso a través de las tools de Copilot** y **revisan las rutas de los comandos antes de ejecutarlos**. Pero **pueden no detectar el acceso indirecto** y **no sustituyen a los permisos del sistema operativo**.
- **Cloud agent:** según Learn, **no respeta** las content exclusions.
- **Participant `@github`** en VS Code y Visual Studio: no se aplican (Learn).
- **Información semántica:** el IDE puede aportar tipos, definiciones o configuración de compilación de un archivo excluido de forma indirecta.
- **No se aplican** a **enlaces simbólicos** ni a repos en **sistemas de archivos remotos**.
- **No es una frontera de seguridad del sistema de archivos**, y no está garantizada con servidores o clientes MCP de terceros.

> Conclusión para el examen: las content exclusions **reducen la exposición** del contenido a Copilot, pero **no son un control de seguridad absoluto**. Los secretos siguen fuera del código, con los permisos y el *secret scanning* de siempre.

## Comprobar y propagar cambios

> Fuente: [GitHub Docs: Excluding content](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot)

- Los cambios tardan **hasta 30 minutos** en llegar a los IDEs con los ajustes ya cargados.
- **Recargar ya:**
  - **VS Code:** paleta → **Developer: Reload Window**;
  - **JetBrains y Visual Studio:** cerrar y volver a abrir;
  - **Vim/Neovim:** se actualizan solos al abrir cada archivo.
- **Probar completions:** edita un archivo no excluido (aparecen sugerencias) y otro excluido (no aparecen).
- **Probar Chat:** abre solo el archivo excluido, adjúntalo y pide `explain this file`. **No se usará ni aparecerá como referencia.**
- **Indicador:** el icono de Copilot con **línea diagonal**. Al pasar el ratón ves qué ajuste lo causa.

## Código público, code referencing e indemnización

> Fuentes: [Docs: code referencing](https://docs.github.com/en/copilot/concepts/completions/code-referencing) · [Learn: protecciones contractuales](https://learn.microsoft.com/training/modules/github-copilot-management-and-customizations/3-github-copilot-contractual-protections-disabling-matching-public-code)

- **Índice de código público:**
  - repos públicos de **GitHub.com** (no repos privados ni código de otras plataformas);
  - se **actualiza periódicamente**, así que puede estar desfasado.
- **Comprobación inline:** la sugerencia **más unos 150 caracteres** de código alrededor.
  - Se ejecuta **cuando aceptas la sugerencia sin cambiarla**, y registra las URLs y las licencias coincidentes.
- **Frecuencia:** las coincidencias ocurren en **menos del 1%** de las sugerencias inline.
- **Según la policy:**
  - **Block**: las sugerencias coincidentes **se bloquean**;
  - **Allow**: se muestran con **referencias** (repos y licencia). En Chat de GitHub aparecen debajo de la respuesta; en las sesiones de agente, con un enlace en el log.
- **Para qué:** decidir si usar, **atribuir** o eliminar el código coincidente.
- **Indemnización de IP:** Business y Enterprise **con Block** activado.
- **Cloud agent:** no aplica la policy de código público y **puede generar coincidencias incluso con Block**.

## Troubleshooting

> Fuente: [GitHub Docs: Troubleshooting common issues](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues)

| Síntoma | Causa y solución |
|---|---|
| **Sin sugerencias en algunos archivos** (Business/Enterprise) | Content exclusion: el icono tiene una línea diagonal |
| **"Copilot could not connect to server. Extension activation failed"** | **Sin plan de Copilot** o fallo al pedir el token a api.github.com. **Cierra sesión y vuelve a entrar** en el IDE |
| **Extensión inutilizable** | Actualízala: los clientes antiguos no llegan a los servidores. Las cuentas de **GHE.com** deben ajustar la configuración antes de iniciar sesión |
| **Rate limit** | Por volumen de peticiones, sobre todo en algunos modelos. **Espera y reintenta**, cambia de modelo o sube de plan |
| **El último Copilot Chat falla en VS Code** | Chat va ligado a las versiones de VS Code: **actualiza VS Code** |
| **Problemas de autenticación en VS Code** | Accounts → Sign out → **Developer: Reload Window** → volver a iniciar sesión |
| **Respuestas sin sentido** | Es la naturaleza probabilística del modelo, **no una brecha de seguridad**. Para el agente, revisa sus llamadas a tools y deshaz cambios; reenvía, cambia de modelo o añade instrucciones explícitas |
| **Red, proxy o certificados** | **GitHub Copilot: Collect Diagnostics**; configurar el proxy y los certificados; permitir los dominios de Copilot en el firewall |

## Content exclusion frente a .gitignore y code referencing

> Fuentes: [Docs: Excluding content](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot) · [Docs: code referencing](https://docs.github.com/en/copilot/concepts/completions/code-referencing)

| | Qué controla | Dirección |
|---|---|---|
| **`.gitignore`** | Qué archivos **rastrea Git**. No tiene nada que ver con Copilot | — |
| **Content exclusion** | Qué contenido **puede leer Copilot como contexto**. Los archivos **siguen en el repo** y bajo control de versiones | **Entrada** (lo que entra al prompt) |
| **Suggestions matching public code / code referencing** | Qué **sugerencias se muestran** si coinciden con código público | **Salida** (lo que devuelve) |

- **Quién puede gestionar las exclusiones:** **administradores del repositorio**, **propietarios de la organización** y **propietarios de la enterprise**.
  - Quien tiene el rol **Maintain** en un repo **puede verlas, pero no editarlas**.

## Trampas típicas del examen

- **Repo** (admins) → afecta a todos los usuarios de la enterprise en ese repo. **Organización** → usuarios con seat de esa organización. **Enterprise** → todos.
- `"secrets.json"` = en cualquier lugar; `"/secrets.json"` = solo en la raíz.
- Las exclusiones **no cubren** symlinks, sistemas de archivos remotos ni accesos indirectos. **No son una frontera de seguridad.**
- Edit y Agent modes: **no admitidos** en la tabla de Docs. Cloud agent: **no las respeta** (Learn).
- Code referencing: **~150 caracteres**, **<1%** de sugerencias, se comprueba al **aceptar sin cambios**.
- "Could not connect to server" → **sin plan** o fallo de token → **cerrar sesión y volver a entrar**.
