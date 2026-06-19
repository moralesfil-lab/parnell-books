export function bookshopUrl(title: string, author: string) {
  const q = encodeURIComponent(`${title} ${author}`);
  return `https://bookshop.org/search?keywords=${q}`;
}

export function amazonUrl(title: string, author: string) {
  const q = encodeURIComponent(`${title} ${author}`);
  return `https://www.amazon.com/s?k=${q}&i=stripbooks`;
}
