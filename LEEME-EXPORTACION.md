# CREA CON IA — Alternativa neón: exportación completa

## Abrir y ejecutar en Visual Studio Code

1. Extrae el ZIP completo; no abras el proyecto directamente dentro del ZIP.
2. En Visual Studio Code, usa Archivo → Abrir carpeta y selecciona `crea-con-ia-neon`, donde está `package.json`.
3. Instala Node.js 22.12 o posterior (se verificó con Node.js 22.23.5). Para reproducir exactamente las dependencias del `bun.lock`, instala Bun (se verificó con Bun 1.4.4).
4. Abre Terminal → Nueva terminal y ejecuta:

```sh
bun install --frozen-lockfile
npm run dev
```

5. Abre la dirección Local que indique la terminal. Puedes fijarla con:

```sh
npm run dev -- --host 127.0.0.1 --port 5173
```

Alternativa con npm, sin Bun:

```sh
npm install
npm run dev
```

La alternativa npm usa los rangos de `package.json`; npm no utiliza `bun.lock`, por lo que puede resolver otras versiones. La instalación comprobada para esta entrega fue la de Bun con el archivo de bloqueo original.

## Comprobar el proyecto

```sh
npm run test -- --maxWorkers=2
```

Las cuatro pruebas originales pasan. La copia independiente se ejecutó en modo desarrollo y se verificó en navegador, tanto en computadora como en móvil. No se verificó una compilación de producción ni el despliegue en un servicio distinto; estos no son necesarios para editar y ejecutar localmente.

## Contenido y fidelidad

Los 83 archivos originales de código, configuración, pruebas y recursos incluidos se copiaron byte por byte. `EXPORTACION/archivos-originales.json` enumera sus rutas, tamaños y SHA-256. Están todos los componentes reutilizables existentes, aunque la landing no los importe directamente. Se conserva `src/routeTree.gen.ts`, que TanStack puede regenerar automáticamente.

Las cuatro fotografías realmente utilizadas están completas en sus rutas originales:

- `src/assets/hero.jpg`
- `src/assets/prendas.jpg`
- `src/assets/objetos.jpg`
- `src/assets/impresion.jpg`

También está `public/favicon.ico`. El logotipo CREA CON IA lo dibuja el código de `NeonLanding.tsx`, no una imagen omitida. No existen otras fotografías, logotipos ni fuentes locales en el proyecto original. Los iconos de componentes reutilizables proceden de sus dependencias, declaradas en `package.json`.

## Tipografía y conexión a Internet

El original carga Orbitron y Exo 2 desde Google Fonts en `src/routes/__root.tsx`. Esa referencia se conserva intacta para no alterar el código real. Se incluyó además una copia local de las ocho fuentes solicitadas por el CSS original, con sus licencias, en `EXPORTACION/fuentes/`.

Para optar por fuentes locales después de la exportación: copia esa carpeta a `public/fonts/`, cambia únicamente el enlace de Google Fonts de `src/routes/__root.tsx` por `/fonts/fuentes-locales.css` y elimina, si quieres, las dos preconexiones a Google Fonts. Este ajuste no se aplicó en la entrega, para preservar exactamente el código original. La instalación inicial de dependencias y el enlace de Hotmart necesitan Internet.

## Por qué no hay index.html o tailwind.config.js

Estos archivos NO existen en el proyecto original y no se han inventado. TanStack Start genera el documento HTML mediante `src/routes/__root.tsx`, con `HeadContent`, `Scripts` y las rutas. Vite arranca el proyecto con `vite.config.ts`. Tailwind CSS v4 se configura en `src/styles.css` y con su integración de Vite; no necesita `tailwind.config.js` ni una configuración PostCSS adicional.

## Exclusiones deliberadas

No se incluyen metadatos del repositorio (`.git`, `.jj`), metadatos internos de la plataforma (`.lovable`), cachés (`.oj-cache`), `node_modules`, salidas compiladas, archivos temporales ni secretos. Ninguno contiene código fuente necesario para esta landing. Las dependencias se reinstalan desde `package.json` y `bun.lock`. Este proyecto no requiere un archivo `.env` ni credenciales para mostrar la landing.

Precio, temario, enlace Hotmart, secciones, imágenes, colores y animaciones permanecen sin cambios. No se ha rediseñado ni reconstruido la página.
