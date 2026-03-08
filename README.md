# mkLive

mkLive es una aplicación web estática para escribir, previsualizar y exportar documentos Markdown directamente en el navegador. Está pensada como producto utilizable y desplegable, no como demo técnica: editor cómodo, preview en tiempo real, persistencia local, exportación a `.md`, exportación a Word `.docx`, preparación de PDF mediante impresión optimizada del documento renderizado, tema claro/oscuro y layout responsive.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- `react-markdown`
- `remark-gfm`
- `docx`

## Funcionalidades principales

- Editor Markdown rápido y limpio
- Preview en tiempo real con GitHub Flavored Markdown
- Importación de archivos `.md`
- Importación por drag and drop sobre el editor
- Descarga del contenido original como `.md`
- Exportación a `.docx` compatible con Microsoft Word
- Exportación a PDF mediante diálogo nativo de impresión, sin ventanas emergentes
- Tema claro/oscuro con persistencia
- Autosave de contenido y preferencias en `localStorage`
- Experiencia responsive:
  - escritorio con dos paneles
  - móvil con cambio entre editor y preview

## Estructura del proyecto

```text
.
├─ public/
├─ src/
│  ├─ components/
│  ├─ hooks/
│  ├─ lib/
│  ├─ styles/
│  └─ types/
├─ .github/workflows/
├─ index.html
├─ package.json
├─ postcss.config.cjs
├─ tailwind.config.ts
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre la URL local que te muestre Vite.

## Build de producción

```bash
npm run build
```

La salida estática se generará en `dist/`.

El proyecto incluye [`.gitignore`](./.gitignore) para mantener fuera del repositorio `node_modules/`, `dist/` y artefactos temporales de TypeScript.

## Despliegue en GitHub Pages

El proyecto ya incluye un workflow en [`deploy.yml`](./.github/workflows/deploy.yml) para publicar automáticamente en GitHub Pages.

### Opción recomendada: GitHub Actions

1. Sube el proyecto a un repositorio en GitHub.
2. Asegúrate de que la rama principal sea `main`.
3. En GitHub, entra en `Settings > Pages`.
4. En `Build and deployment`, selecciona `GitHub Actions`.
5. Haz push a `main`.
6. GitHub ejecutará el workflow y publicará `dist/`.

### Despliegue manual de `dist/`

1. Ejecuta `npm install`.
2. Ejecuta `npm run build`.
3. Publica el contenido de `dist/` en el hosting estático que prefieras.

### Nota sobre `base` path

La configuración de Vite usa `base: './'`, por lo que los assets generados se resuelven con rutas relativas. Esto simplifica el despliegue en GitHub Pages y otros hostings estáticos sin tener que ajustar el nombre del repositorio.

Como la app no usa routing en cliente, esta estrategia es segura para GitHub Pages.

## Decisiones técnicas principales

### UI y experiencia

- Layout principal de dos paneles en escritorio.
- En móvil se usa un conmutador entre editor y preview para no comprimir ambas vistas.
- La app usa superficies tipo panel, una hoja de documento más cuidada para la preview y feedback visual con toasts.
- La barra de acciones y métricas se convierte en rail horizontal desplazable en pantallas pequeñas para evitar saturación y mantener acceso rápido.
- Se usan fuentes locales empaquetadas con npm para evitar dependencias externas y mejorar el acabado visual.

### Persistencia

- El contenido Markdown, el título del documento y el tema se guardan en `localStorage`.
- Al recargar, la sesión anterior se recupera automáticamente.
- El tema inicial detecta la preferencia del sistema si todavía no existe una preferencia guardada.

### Renderizado Markdown

- La preview usa `react-markdown` con `remark-gfm`.
- Se ha cuidado la presentación de headings, tablas, blockquotes, checklists y bloques de código para que el documento se sienta más editorial que genérico.

### Exportación a PDF

- La exportación a PDF se resuelve con un documento temporal dentro de un `iframe` oculto y estilos de impresión específicos.
- Este enfoque evita depender de ventanas emergentes y funciona mejor frente a bloqueadores del navegador.
- Esto permite conservar mejor tipografía, jerarquía, tablas, bloques de código y saltos de página en un entorno 100% estático.
- El flujo esperado es pulsar `Exportar PDF` y elegir `Guardar como PDF` en el diálogo de impresión del navegador.

### Exportación a Word

- La exportación `.docx` se genera en el navegador con `docx`.
- El conversor mapea headings, párrafos, listas, tablas, blockquotes, separadores y bloques de código a elementos de Word.
- La estructura del documento se conserva razonablemente sin depender de backend.

## Limitaciones conocidas

- La exportación a PDF depende del motor de impresión del navegador. El resultado suele ser muy bueno, pero el cuadro final de guardado es el del propio navegador.
- La exportación `.docx` simplifica algunos casos complejos de Markdown avanzado. Por ejemplo:
  - estructuras muy anidadas
  - contenido HTML embebido
  - personalizaciones complejas de tablas
- No hay sincronización entre dispositivos porque la app no usa backend ni base de datos.

## Cómo probar la app

1. Ejecuta `npm install`.
2. Ejecuta `npm run dev`.
3. Edita el contenido en el panel izquierdo.
4. Comprueba la preview en tiempo real en el panel derecho o en la pestaña `Preview` en móvil.
5. Importa un `.md`.
6. Descarga el contenido como `.md`.
7. Exporta a `.docx` y ábrelo en Microsoft Word.
8. Exporta a PDF y usa `Guardar como PDF`.
9. Recarga la página y verifica que el contenido y el tema se conservan.

## Archivos importantes

- [`src/App.tsx`](./src/App.tsx): orquesta estado, persistencia, importación y exportaciones.
- [`src/components/MarkdownDocument.tsx`](./src/components/MarkdownDocument.tsx): renderiza el Markdown compartiendo la misma base visual para preview y PDF.
- [`src/lib/exportDocx.ts`](./src/lib/exportDocx.ts): convierte Markdown a `.docx` en el navegador.
- [`src/lib/exportPdf.ts`](./src/lib/exportPdf.ts): prepara la ventana de impresión optimizada para PDF.
- [`src/styles/index.css`](./src/styles/index.css): define tokens visuales, temas y ajustes globales.
