export function countWords(content: string): number {
  const words = content.trim().match(/\S+/g);
  return words ? words.length : 0;
}

export function countCharacters(content: string): number {
  return content.length;
}

export function estimateReadingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 220));
}

export function formatClock(date: Date | null): string {
  if (!date) {
    return 'Sin guardar';
  }

  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function toSlug(input: string): string {
  const normalized = input
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9-_ ]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase();

  return normalized || 'documento-markdown';
}
