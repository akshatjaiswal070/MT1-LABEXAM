
export function searchBooks(books, query = '') {
  const term = String(query).trim().toLowerCase();
  return books.filter(b => [b.title, b.author].some(v => String(v ?? '').toLowerCase().includes(term)));
}


export function filterCategory(books, category = '') {
  const value = String(category).trim().toLowerCase();
  return value ? books.filter(b => String(b.category).toLowerCase() === value) : [...books];
}


export function filterAuthor(books, author = '') {
  const value = String(author).trim().toLowerCase();
  return value ? books.filter(b => String(b.author).toLowerCase().includes(value)) : [...books];
}


export function filterPrice(books, min = 0, max = Infinity) {
  return books.filter(b => b.price >= min && b.price <= max);
}

