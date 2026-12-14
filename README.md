# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## Hero de inicio con videos

Coloca los clips del hero en `src/assets/videos/` o `public/videos/`. Se detectan automáticamente los archivos `.mp4`, `.webm` y `.ogv` de ambas carpetas y se reproducen en orden alfabético; usa prefijos como `01-`, `02-` para controlar la secuencia. La lista de `public/videos/` se genera al cargar la configuración de Astro, también cuando Cloudflare ejecuta directamente `npx cf build`; si agregas o renombras videos mientras el servidor de desarrollo está encendido, reinícialo para actualizar la lista. Los clips no se solicitan hasta que el hero aparece en pantalla. Cada clip se reproduce según su duración y cambia al siguiente con un fundido de 500 ms; al terminar la lista, la reproducción vuelve al primer clip. Si solo hay un video, ese video se repite en bucle. El siguiente video empieza a cargarse en los últimos 5 segundos del clip actual, en lugar de precargar todos los videos desde el inicio. La reproducción se pausa cuando el hero sale de pantalla o la pestaña queda oculta, y se reanuda al volver. Los videos se reproducen silenciados; el hero conserva un fondo estático con movimiento reducido o cuando el dispositivo indica ahorro de datos.

La duración afecta el tiempo de reproducción y puede influir en el tamaño total, pero la resolución, el bitrate y el códec determinan en gran medida el peso del archivo y qué tan fluida será la reproducción. Para compatibilidad amplia, exporta MP4 con video H.264/AVC y píxeles `yuv420p`; la extensión `.mp4` solo indica el contenedor y no garantiza que el navegador soporte el códec interno. HEVC/H.265 (`hvc1`) no funciona en todos los navegadores. Para un hero, usa clips cortos en 1080p o menos, con bitrate moderado y evita 4K si no es necesario.

Las imágenes de las tarjetas de inicio están en `public/images/`; reemplázalas conservando los nombres de archivo para mantener sus enlaces y textos alternativos.

## Donaciones con PayPal

La página `/donar` usa la API REST y el JavaScript SDK oficiales de PayPal, en MXN. Las donaciones únicas permiten tarjeta directa mediante PayPal Card Fields cuando la cuenta mexicana tiene habilitada esa capacidad, además del checkout de PayPal. Las donaciones mensuales usan planes de $50, $100 y $250 MXN; el importe personalizado está disponible solo para donaciones únicas. La integración de la API no requiere una suscripción mensual, pero PayPal cobra comisiones por procesar transacciones.

Para desarrollo local, crea `.dev.vars` en la raíz (está ignorado por Git):

```dotenv
PAYPAL_CLIENT_ID=tu_client_id_de_sandbox
PAYPAL_CLIENT_SECRET=tu_client_secret_de_sandbox
PAYPAL_ENVIRONMENT=sandbox
PAYPAL_PLAN_MXN_50=tu_plan_mensual_de_50_mxn
PAYPAL_PLAN_MXN_100=tu_plan_mensual_de_100_mxn
PAYPAL_PLAN_MXN_250=tu_plan_mensual_de_250_mxn
```

Configura primero una aplicación REST de sandbox en PayPal Developer y crea en PayPal un producto y tres planes de facturación mensual en MXN. Para producción, registra las mismas variables y los secretos en Cloudflare; usa credenciales y planes de producción y cambia `PAYPAL_ENVIRONMENT` a `live`. No publiques el `client secret` ni lo agregues al código. La tarjeta directa solo aparecerá si PayPal habilita Advanced Credit and Debit Card Payments para la cuenta receptora.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
