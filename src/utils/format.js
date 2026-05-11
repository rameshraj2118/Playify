export function formatTime(seconds = 0) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
}

export function compactCount(value = 0) {
  return new Intl.NumberFormat(undefined, { notation: 'compact' }).format(value);
}
