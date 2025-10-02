export type Channel = { id: string; name: string; category: string; hd?: boolean };
export type VOD = { id: string; title: string; genre: string; year?: number };

export function filterChannels(list: Channel[], q: string, category?: string): Channel[] {
  const term = q.trim().toLowerCase();
  return list.filter(c => {
    const matchesText = !term || c.name.toLowerCase().includes(term);
    const matchesCat = !category || c.category === category;
    return matchesText && matchesCat;
  });
}

export function filterVOD(list: VOD[], q: string, genre?: string): VOD[] {
  const term = q.trim().toLowerCase();
  return list.filter(v => {
    const matchesText = !term || v.title.toLowerCase().includes(term);
    const matchesGenre = !genre || v.genre === genre;
    return matchesText && matchesGenre;
  });
}
