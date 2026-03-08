const MARKDOWN_EXTENSION_PATTERN = /\.(md|markdown|mdown|mkd)$/i;

export function isMarkdownFile(file: File): boolean {
  if (MARKDOWN_EXTENSION_PATTERN.test(file.name)) {
    return true;
  }

  return file.type === 'text/markdown' || file.type === 'text/plain';
}

export function getDocumentTitleFromFile(file: File): string {
  return file.name.replace(/\.(md|markdown|mdown|mkd|txt)$/i, '').trim();
}
