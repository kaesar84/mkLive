export const APP_NAME = 'mkLive';

export const STORAGE_KEYS = {
  markdown: 'mklive:markdown',
  title: 'mklive:title',
  theme: 'mklive:theme',
} as const;

export const DEFAULT_DOCUMENT_TITLE = '';
export const FALLBACK_EXPORT_TITLE = 'Documento Markdown';
export const LEGACY_PLACEHOLDER_TITLES = ['Documento de trabajo', 'Nuevo documento'] as const;

export const DEFAULT_MARKDOWN = `# Documento de muestra

Bienvenido a **mkLive**, una app estática para escribir, revisar y exportar documentos en Markdown con un flujo limpio y centrado en el contenido.

> Usa este documento de ejemplo para comprobar estilos, tablas, listas, código y la exportación.

## Checklist rápida

- [x] Vista previa en tiempo real
- [x] Tema claro y oscuro
- [x] Importación y descarga de archivos \`.md\`
- [x] Exportación a PDF desde el navegador
- [x] Exportación a Word \`.docx\`

## Tabla de ejemplo

| Bloque | Estado | Nota |
| --- | --- | --- |
| Redacción | Listo | Texto con buena jerarquía visual |
| Revisión | En curso | Ajusta detalles antes de exportar |
| Entrega | Pendiente | Genera PDF o Word cuando quieras |

## Fragmento de código

\`\`\`ts
function greet(name: string) {
  return \`Hola, \${name}. Tu documento está listo.\`;
}
\`\`\`

## Pautas

1. Escribe en el panel izquierdo.
2. Revisa el resultado en el panel derecho.
3. Exporta en el formato que necesites.

---

Si limpias el documento, la app seguirá guardando tus cambios automáticamente en \`localStorage\`.`;
