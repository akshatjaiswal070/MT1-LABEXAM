
export function searchBooks(books, query = '') {
  const term = String(query).trim().toLowerCase();
  return books.filter(b => [b.title, b.author].some(v => String(v ?? '').toLowerCase().includes(term)));
}

