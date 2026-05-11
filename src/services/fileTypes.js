export const AUDIO_EXTENSIONS = new Set(['.mp3', '.wav', '.flac', '.aac', '.m4a', '.ogg']);

export function isAudioFile(filePath) {
  const lower = filePath.toLowerCase();
  return Array.from(AUDIO_EXTENSIONS).some((extension) => lower.endsWith(extension));
}
