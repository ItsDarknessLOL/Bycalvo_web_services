# Configuration & Externalized Settings Inventory

El proyecto tiene configuración centralizada en Astro, TypeScript y Cloudflare Workers, además de los scripts y dependencias de npm. No se encontraron perfiles de entorno diferenciados, archivos `.env` presentes, secretos declarados ni variables de entorno referenciadas por el código revisado.

## Configuration Sources

| Source | Type | Path/Location | Notes |
|---|---|---|---|
| npm project manifest | Build/runtime metadata | `package.json` | Scripts, dependencias directas y requisito de Node.js. |
| npm lockfile | Dependency resolution | `package-lock.json` | Lockfile v3; fija las versiones instaladas del árbol de dependencias. |
| Astro | Application/build configuration | `astro.config.mjs` | Activa el adaptador Cloudflare y el plugin Vite de Tailwind CSS. |
| Cloudflare Workers | Deployment/runtime configuration | `cloudflare.config.ts` | Define el Worker, su fecha y flag de compatibilidad, entrypoint, binding de assets y observabilidad. |
| TypeScript | Type-checking configuration | `tsconfig.json` | Extiende la configuración estricta de Astro, incluye tipos Astro/Cloudflare y excluye `dist`. |
| VS Code launch | Local development configuration | `.vscode/launch.json` | Configura el lanzamiento del servidor Astro de desarrollo. |
| VS Code extensions | Editor recommendations | `.vscode/extensions.json` | Recomienda la extensión `astro-build.astro-vscode`. |
| Git ignore rules | Repository/local configuration | `.gitignore` | Excluye salidas generadas, dependencias, logs, `.env`, `.env.production` y estado local de Wrangler. |
| Environment files | Environment configuration | `.env`, `.env.production` | No se encontraron estos archivos; solo están excluidos por `.gitignore`. |
| Generated Astro metadata | Generated configuration/types | `.astro/` | Archivos generados por Astro; no son fuente de configuración versionada. |
| Generated Cloudflare types | Generated types | `.cloudflare/types/index.d.ts` | Tipos generados para Cloudflare; el directorio `.cloudflare/` contiene estado local ignorado. |

## Build Profiles

| Profile | Activation | Purpose | Key Dependencies/Plugins |
|---|---|---|---|
| Desarrollo | `npm run dev` | Ejecuta `astro dev`. | Astro; configuración de Vite/Tailwind y adaptador Cloudflare en `astro.config.mjs`. |
| Build | `npm run build` | Ejecuta `astro build` para generar la aplicación. | Astro, `@astrojs/cloudflare` y `@tailwindcss/vite`. |
| Preview | `npm run preview` | Ejecuta `astro preview` para previsualizar el build localmente. | Astro. |
| Astro CLI | `npm run astro -- ...` | Expone el CLI de Astro. | Astro. |
| Generación de tipos | `npm run generate-types` | Ejecuta `cf workers types`. | `cf`; genera tipos de Cloudflare. |

No hay perfiles de compilación condicionales ni activación por flags de entorno documentados.

## Runtime Profiles

| Profile | Activation Method | Config Files | Key Overrides |
|---|---|---|---|
| Desarrollo local | `npm run dev` o configuración de VS Code | `astro.config.mjs`, `.vscode/launch.json` | Servidor de desarrollo de Astro; no se declaran overrides por entorno. |
| Worker Cloudflare | Configuración del adaptador durante el build/despliegue | `astro.config.mjs`, `cloudflare.config.ts` | Worker `bycalvo-web-services`, compatibilidad del 2026-12-08, binding `ASSETS` y observabilidad habilitada. |

No se encontraron archivos específicos como `.env.development`, `.env.production` o configuraciones separadas por ambiente. Tampoco se declaran perfiles compuestos.

## Properties Inventory

### Proyecto / build

| Property Key | Default | Profiles | Source |
|---|---|---|---|
| `name` | `bycalvo-web-services` | Todos | `package.json` |
| `version` | `0.0.1` | Todos | `package.json` |
| `type` | `module` | Todos | `package.json` |
| `engines.node` | `>=22.23.4` | Desarrollo/build | `package.json` |
| `scripts.dev` | `astro dev` | Desarrollo | `package.json` |
| `scripts.build` | `astro build` | Build | `package.json` |
| `scripts.preview` | `astro preview` | Preview local | `package.json` |
| `scripts.astro` | `astro` | CLI | `package.json` |
| `scripts.generate-types` | `cf workers types` | Generación de tipos | `package.json` |
| `dependencies.@astrojs/cloudflare` | `^15.0.0` | Todos | `package.json`; resuelto a `15.0.0` en `package-lock.json` |
| `dependencies.@tailwindcss/vite` | `^4.3.5` | Build/desarrollo | `package.json`; resuelto a `4.3.5` en `package-lock.json` |
| `dependencies.astro` | `^7.5.1` | Todos | `package.json`; resuelto a `7.5.1` en `package-lock.json` |
| `dependencies.cf` | `^1.1.0` | Generación de tipos | `package.json`; resuelto a `1.1.0` en `package-lock.json` |
| `dependencies.tailwindcss` | `^4.3.5` | Build/desarrollo | `package.json`; resuelto a `4.3.5` en `package-lock.json` |
| Lockfile | `lockfileVersion: 3` | Instalación | `package-lock.json` |

### Astro / TypeScript / Cloudflare Worker

| Property Key | Default | Profiles | Source |
|---|---|---|---|
| `vite.plugins` | `tailwindcss()` | Build/desarrollo | `astro.config.mjs` |
| `adapter` | `cloudflare()` | Build/despliegue | `astro.config.mjs` |
| `worker.name` | `bycalvo-web-services` | Worker Cloudflare | `cloudflare.config.ts` |
| `worker.compatibilityDate` | `2026-12-08` | Worker Cloudflare | `cloudflare.config.ts` |
| `worker.compatibilityFlags` | `global_fetch_strictly_public` | Worker Cloudflare | `cloudflare.config.ts` |
| `worker.entrypoint` | `@astrojs/cloudflare/entrypoints/server` | Worker Cloudflare | `cloudflare.config.ts` |
| `worker.env.ASSETS` | `bindings.assets()` | Worker Cloudflare | `cloudflare.config.ts` |
| `worker.observability.enabled` | `true` | Worker Cloudflare | `cloudflare.config.ts` |
| `extends` | `astro/tsconfigs/strict` | TypeScript | `tsconfig.json` |
| `include` | `.astro/types.d.ts`, `**/*`, `./.cloudflare/types/index.d.ts` | TypeScript | `tsconfig.json` |
| `exclude` | `dist` | TypeScript | `tsconfig.json` |

No se encontraron referencias a variables externas en el código de `src/` ni placeholders de resolución de configuración.

## Startup Parameters & Resource Requirements

| Service | JVM/Runtime Options | Memory | Instance Count |
|---|---|---|---|
| Herramientas de desarrollo/build | Node.js `>=22.23.4`; no se declaran argumentos de inicio adicionales | No especificada | No aplica |
| Cloudflare Worker | Entrypoint de Astro Cloudflare; sin parámetros de runtime adicionales declarados | No especificada en el proyecto | No especificado |

No se encontraron límites de memoria/CPU, cantidad de instancias, flags de Node.js ni opciones de escalado en los archivos revisados.

## Startup Dependency Chain

1. Desarrollo local: Node.js/npm → `astro dev`; no hay servicios externos configurados como dependencia de arranque.
2. Despliegue: build de Astro → adaptador Cloudflare → Worker `bycalvo-web-services`, con el binding de assets. No hay una cadena de otros servicios, health checks o tiempos de espera declarados.

## Secrets & Sensitive Configuration

| Secret Reference | Type | Storage (masked) |
|---|---|---|
| No detectado | — | No hay valores o referencias a secretos en los archivos de configuración revisados. `.env` y `.env.production` están excluidos por `.gitignore`, pero no se encontraron esos archivos. |

### Secrets Provisioning Workflow

No se encontró un flujo de aprovisionamiento de secretos, identidad administrada, proveedor de secretos ni binding sensible declarado. Si el despliegue requiere secretos en el futuro, este inventario no permite determinar su origen o mecanismo de provisión.

## Feature Flags

| Flag Name | Default | Controlled By |
|---|---|---|
| No se encontraron feature flags de aplicación. | — | — |
| `global_fetch_strictly_public` (flag de compatibilidad de plataforma, no toggle funcional de la aplicación) | Habilitado | `worker.compatibilityFlags` en `cloudflare.config.ts` |

## Framework & Runtime Versions

| Component | Version | Source |
|---|---|---|
| Node.js | `>=22.23.4` | `package.json` (`engines.node`) |
| Astro | `^7.5.1` declarado; `7.5.1` bloqueado | `package.json`, `package-lock.json` |
| Adaptador Astro para Cloudflare | `^15.0.0` declarado; `15.0.0` bloqueado | `package.json`, `package-lock.json` |
| Plugin Vite de Tailwind CSS | `^4.3.5` declarado; `4.3.5` bloqueado | `package.json`, `package-lock.json` |
| Tailwind CSS | `^4.3.5` declarado; `4.3.5` bloqueado | `package.json`, `package-lock.json` |
| CLI `cf` | `^1.1.0` declarado; `1.1.0` bloqueado | `package.json`, `package-lock.json` |
| npm lockfile | Versión 3 | `package-lock.json` |
| Cloudflare Workers compatibility date | `2026-12-08` | `cloudflare.config.ts` |

> Note: No se encontró configuración de despliegue externa o específica de una cuenta Cloudflare; los límites de recursos, secretos y valores administrados fuera del repositorio no pueden confirmarse con los archivos disponibles.
