# theligero — personal portfolio

Static website, no framework, build step or external dependencies. All content is in English. The site works locally by opening `index.html`, and on GitHub Pages.

## Publicación (GitHub Pages)

1. Crea un repositorio público llamado **theligero.github.io** (distinto de `theligero/theligero`, que es el README de perfil). Puedes hacerlo desde https://github.com/new.
2. Copia el contenido de este ZIP en la raíz del repositorio (no subas la carpeta contenedora como otro nivel). Debe quedar `index.html` al mismo nivel que `style.css`, `app.js`, `projects.js`, `project.html` y `assets/`.
3. Haz commit en `main`. En Settings → Pages → Build and deployment, selecciona Deploy from a branch, `main`, `/(root)` y Save.
4. La dirección será https://theligero.github.io/ cuando se publique. Añádela al campo Website de tu perfil y después al CV.

## Previsualización local

Abre `index.html` en el navegador. También puedes ejecutar `python -m http.server 8000` desde la carpeta y abrir http://localhost:8000. No necesitas instalar npm ni dependencias. Los filtros y las fichas funcionan en ambos modos.

## Añadir capturas y vídeos

Guarda los archivos en `assets/media/` (puedes crear una carpeta por proyecto). Abre `projects.js`, busca el proyecto por su `id` y sustituye su `media:[]` por una lista como esta:

```js
media: [
  {type:'image', src:'assets/media/silent-hill-audio/cover.webp', alt:'Parking scene in Unity', caption:'In-engine scene', cover:true},
  {type:'image', src:'assets/media/silent-hill-audio/fmod.webp', alt:'FMOD event editor', caption:'FMOD event setup'},
  {type:'video', src:'assets/media/silent-hill-audio/demo.mp4', alt:'Audio demo', caption:'Interactive sound demonstration'}
]
```

La imagen con `cover:true` sustituye automáticamente el gráfico conceptual de la tarjeta y la cabecera de la ficha. Si no hay imágenes, se mantiene un diagrama conceptual identificado como tal. Las capturas son enlaces a la imagen original. Usa WebP/JPG para fotos y PNG para interfaces, idealmente 1600 px de ancho. Comprime los vídeos y no subas binarios grandes; si alojas una demo fuera, puedes añadir el enlace en la ficha adaptando `app.js` o usar una URL directa de vídeo autorizada.

## Contacto y CV

En el inicio de `projects.js`, rellena `email`, `linkedin` y `cv` solo cuando quieras publicarlos. Por ejemplo, guarda una versión pública del CV en `assets/ignacio-ligero-cv.pdf` y usa esa ruta como valor de `cv`. Los botones aparecen automáticamente. No se incluyen datos de contacto ni un CV ficticios.

## Editar proyectos

`projects.js` contiene todo el catálogo. `featured:true` añade la tarjeta a Selected work. Las fichas se generan automáticamente a partir de los datos. Puedes añadir `lessons` y `credits` como texto, y `repoLabel` para enlaces a repositorios relacionados. Los filtros usan los valores de `categories` (para crear nuevas categorías actualiza también la lista en `app.js`).

Antes de compartir la web con recruiters:
- Revisa las contribuciones individuales y créditos, sobre todo Project Versus, Bot the Builder y Flux Engine original: el texto actual atribuye los sistemas al proyecto, no exclusivamente a Ignacio.
- Revisa Battle City y su enlace (apunta al repositorio general de coursework, no a una ficha dedicada).
- Añade capturas reales y verifica permisos de recursos de terceros. Los estudios inspirados en Silent Hill y Metal Gear son académicos, no oficiales.
- Añade solo material de PS5 si está permitido por las condiciones de la plataforma, la universidad y el proyecto. Por ahora no hay ficha pública de ese trabajo.
- Añade CV/contacto y confirma el estado académico antes de difundirlo.
- Los intereses de Dev Lab son objetivos futuros, no trabajos completados.

## Capturas prioritarias

| Proyecto | Material recomendado |
|---|---|
| Flux Graphics | Ogre y DX12, diagrama de interfaces y benchmark con condiciones y limitaciones |
| Silent Hill 2 | Parking en Unity, FMOD Studio, vídeo de recorrido con audio |
| Metal Gear Solid | Escena de patrulla, detección y árbol de comportamiento |
| Tower Defense | Captura Android/PC, diagrama de módulos |
| Tiro al Pato | Escena de partículas y físicas |
| Project Versus | Combate y sistemas en los que participaste |
| Bot the Builder | Gameplay y créditos |
| Flux Engine | Peppa’s Pizza / Tilt & Roll y arquitectura, con permisos |
| Battle City | Agente, métricas y exportación/integración |

## Más proyectos a incorporar tras confirmar enlaces, contribución y permisos

Plaga Galáctica (PS5/PC), Dungeon Escape (ML-Agents), La Aurisea (Phaser), Peppa’s Pizza, Tilt & Roll, Galaga, VR y experimentos gráficos independientes. Algunos pueden integrarse dentro de Flux o Dev Lab en lugar de duplicar fichas.
