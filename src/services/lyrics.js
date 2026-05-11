export async function loadLocalLyrics(song) {
  if (!song?.path) return [];
  const lrcPath = song.path.replace(/\.[^.]+$/, '.lrc');
  try {
    const response = await fetch(window.playify.songs.toFileUrl(lrcPath));
    if (!response.ok) return [];
    return parseLrc(await response.text());
  } catch {
    return [];
  }
}

export function parseLrc(lrc) {
  return lrc
    .split(/\r?\n/)
    .flatMap((line) => {
      const matches = [...line.matchAll(/\[(\d{2}):(\d{2}(?:\.\d{1,3})?)\]/g)];
      const text = line.replace(/\[[^\]]+\]/g, '').trim();
      return matches.map((match) => ({
        time: Number(match[1]) * 60 + Number(match[2]),
        text,
      }));
    })
    .filter((entry) => entry.text)
    .sort((a, b) => a.time - b.time);
}
