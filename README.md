# GrooveCard

Tarjetas musicales animadas en **SVG + CSS puro** para perfiles de GitHub — sin APIs, sin tokens, sin servidores externos y con tu propia canción y portada.

<p align="center">
  <img src="./assets/vinyl-emerald.svg" alt="GrooveCard Vinyl" width="380" />
  <img src="./assets/cassette-amber.svg" alt="GrooveCard Cassette" width="380" />
</p>
<p align="center">
  <img src="./assets/cd-midnight.svg" alt="GrooveCard CD Holo" width="380" />
  <img src="./assets/compact-sakura.svg" alt="GrooveCard Compact" width="380" />
</p>

## Características

- **SVG + CSS puro** — carga instantánea en GitHub sin JavaScript ni credenciales OAuth.
- **4 estilos animados**:
  - `vinyl` — disco de vinilo circular giratorio + ecualizador.
  - `cassette` — casete retro con doble bobina sincronizada.
  - `cd` — disco compacto giratorio con reflejo holográfico.
  - `compact` — barra horizontal minimalista con onda sonora.
- **5 paletas de color**: `emerald`, `midnight`, `sakura`, `amber` y `light`.
- **Portada personalizada**: incrusta automáticamente tu imagen local (`.jpg`, `.png` o `.webp`) en base64 dentro del SVG, o usa una portada abstracta si no pasas imagen.

## Cómo poner tu propia canción en 2 pasos

### 1. Crea `track.json` (y opcionalmente tu portada) en tu repositorio

```json
{
  "title": "Tu canción",
  "artist": "Artista",
  "subtitle": "Álbum o banda sonora",
  "style": "vinyl",
  "theme": "emerald",
  "progress": 60,
  "cover": "assets/cover.jpg"
}
```

### 2. Genera el SVG en local o automático con GitHub Actions

**En local (Node.js 18+, cero dependencias):**

```bash
node src/render.mjs --config track.json --output assets/groove-card.svg
```

**Automático con GitHub Actions:** copia [.github/workflows/render-card.yml](./.github/workflows/render-card.yml) en tu repo (`tu-usuario/tu-usuario`). Cada vez que edites `track.json` o cambies `assets/cover.jpg`, la Action regenerará `assets/groove-card.svg` sola.

Luego incrusta tu tarjeta en el `README.md` (puedes enlazarla a Spotify, YouTube Music, Apple Music o donde prefieras):

```html
<a href="https://open.spotify.com/search/Tu%20cancion">
  <img src="./assets/groove-card.svg" alt="Tu canción" />
</a>
```

## Opciones avanzadas (`render.mjs`)

Puedes sobrescribir cualquier valor por CLI o variables de entorno:

| Opción CLI | Variable de entorno | Descripción |
| --- | --- | --- |
| `--config` | `GROOVE_CONFIG` | Ruta al JSON de configuración (`track.json`) |
| `--style` | `GROOVE_STYLE` | `vinyl`, `cassette`, `cd` o `compact` |
| `--theme` | `GROOVE_THEME` | `emerald`, `midnight`, `sakura`, `amber` o `light` |
| `--cover` | `GROOVE_COVER` | Ruta a una imagen local (`.jpg`, `.png`, `.webp`) |
| `--heading` | `GROOVE_HEADING` | Encabezado opcional integrado encima de la tarjeta |
| `--heading-color` | `GROOVE_HEADING_COLOR` | Color hexadecimal del encabezado opcional |
| `--output` | `GROOVE_OUTPUT` | Ruta de salida del SVG generado |

Para regenerar todas las muestras en `assets/`:

```bash
npm run build
```

## Licencia y autoría

Distribuido bajo la [Licencia MIT](./LICENSE) — totalmente libre para la comunidad, manteniendo la mención de autoría a **Javier Amado ([@KamiKeys](https://github.com/KamiKeys))**.
