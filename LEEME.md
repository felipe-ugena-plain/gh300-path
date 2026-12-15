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
  bank-en.json          banco de preguntas en inglés por dominio (para práctica y simulacro)
  modules/
    m1a.md / m1a.json   lectura en Markdown y preguntas del módulo
    m1b.md / m1b.json
validate.js             comprueba el contenido: node validate.js
```

## Añadir o ampliar contenido

1. Escribe la lectura en `content/modules/<id>.md` y las preguntas en `content/modules/<id>.json`.
2. En `content/index.json`, pon el módulo con `"status": "ready"`.
3. Ejecuta `node validate.js`, haz commit y push. La app carga el contenido nuevo la próxima vez que se abra con conexión.

Formato de pregunta (`tema` agrupa la evaluación; `ref` es el título de la sección de la lectura, en minúsculas, sin acentos y con guiones):

```json
{"t":"mc","tema":"Modos del Chat","ref":"modos-del-chat","q":"Pregunta…","o":["A","B","C"],"a":1,"e":"Explicación"}
```

| `t` | Respuesta (`a`) |
|---|---|
| `mc` | índice de la opción correcta |
| `multi` | lista de índices |
| `tf` | `true` / `false` |
| `fill` | lista de respuestas aceptadas |
| `order` | `o` contiene los pasos ya en el orden correcto |
| `match` | `p` es una lista de parejas `[izquierda, derecha]` |

Si cambias `index.html` o `sw.js`, sube `VERSION` en `sw.js` para que los móviles descarguen la versión nueva.

## Progreso

El progreso se guarda en el navegador de cada dispositivo. Para pasarlo a otro, ve a **Progreso → Copiar código** y pégalo en **Importar** en el otro dispositivo.
