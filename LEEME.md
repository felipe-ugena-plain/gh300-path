# GH-300 Path

App de estudio para el examen **GitHub Copilot (GH-300)**. Incluye lecturas en español, tests variados con corrección inmediata y evaluación por tema, repaso espaciado, simulacro de examen en inglés y progreso exportable. Funciona sin conexión y se instala en Android.

## Publicar en GitHub Pages

1. Crea un repositorio **público**, por ejemplo `gh300-path`.
2. Sube el contenido de esta carpeta a la raíz del repo:
   ```bash
   cd gh300-app
   git init -b main
   git add .
   git commit -m "GH-300 Path"
   git remote add origin https://github.com/<tu-usuario>/gh300-path.git
   git push -u origin main
   ```
3. En el repo, ve a **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
4. Abre `https://<tu-usuario>.github.io/gh300-path/` en Chrome para Android y pulsa **Instalar** (o menú ⋮ → *Instalar aplicación*).

> Abrir `index.html` con doble clic **no funciona**: los navegadores bloquean la carga de los archivos de `content/`. Para probar en local, usa un servidor: `python -m http.server` y abre http://localhost:8000.

## Estructura

```
index.html              la app (no hace falta tocarla para añadir contenido)
sw.js                   modo sin conexión
manifest.webmanifest    instalación como app
icons/
content/
  index.json            dominios y módulos (status "ready" o "soon")
  modules/
    <id>.md             lectura en Markdown
    <id>.json           preguntas en español
    <id>.en.json        las mismas preguntas en inglés
validate.js             comprueba el contenido: node validate.js
```

## Añadir o ampliar contenido

1. Escribe la lectura en `content/modules/<id>.md` y las preguntas en `content/modules/<id>.json`.
2. Añade la traducción al inglés en `content/modules/<id>.en.json`: un elemento por pregunta, en el mismo orden, con `q`, `e`, y `o` o `p` con el mismo número de opciones (y `a` solo en las de tipo `fill`). El simulacro usa el inglés por defecto.
3. En `content/index.json`, pon el módulo con `"status": "ready"`.
4. Ejecuta `node validate.js`, haz commit y push. La app carga el contenido nuevo la próxima vez que se abra con conexión.

Formato de pregunta (`tema` agrupa la evaluación; `ref` es el título de la sección de la lectura, en minúsculas, sin acentos y con guiones; `url` es la fuente oficial que respalda la respuesta):

```json
{"t":"mc","tema":"Seguridad","ref":"seguridad-salvaguardas-integradas","url":"https://learn.microsoft.com/…","q":"Pregunta…","o":["A","B","C"],"a":1,"e":"Explicación"}
```

Estados de un módulo en `index.json`: `ready` (basado en Learn y Docs), `legacy` (versión anterior, visible hasta que se sustituya) y `soon` (en preparación, con enlace al módulo oficial).

| `t` | Respuesta (`a`) |
|---|---|
| `mc` | índice de la opción correcta |
| `multi` | lista de índices |
| `tf` | `true` / `false` |
| `fill` | lista de respuestas aceptadas |
| `order` | `o` contiene los pasos ya en el orden correcto |
| `match` | `p` es una lista de parejas `[izquierda, derecha]` |

Si cambias `index.html` o `sw.js`, sube `VERSION` en `sw.js` para que los móviles descarguen la versión nueva.

## Progreso y sincronización

El progreso se guarda en cada dispositivo y, si lo activas, se sincroniza entre el navegador y el teléfono mediante un **Gist secreto** de tu cuenta de GitHub (`gh300-progress.json`).

1. Crea un token *fine-grained* en https://github.com/settings/personal-access-tokens/new con **Account permissions → Gists: Read and write** y ningún otro permiso.
2. En la app, ve a **Progreso → Sincronizar navegador y teléfono**, pega el token y pulsa **Conectar**. Repite en cada dispositivo.

La app sincroniza al abrirse, unos segundos después de cada respuesta y al pasar a segundo plano. Si dos dispositivos estudian a la vez, el progreso se combina: XP por dispositivo, la mejor nota de cada test y el historial de los dos. "Borrar progreso" solo borra el dispositivo actual; para empezar de cero en todos, desconecta la sincronización y borra el Gist.

Sin token también puedes copiar el progreso a mano: **Progreso → Copiar código** e **Importar** en el otro dispositivo.
