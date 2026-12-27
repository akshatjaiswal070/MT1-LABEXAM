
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


export function sortBooks(books, sort = 'title') {
  const compare = {
    title: (a,b) => a.title.localeCompare(b.title),
    author: (a,b) => a.author.localeCompare(b.author),
    price: (a,b) => a.price - b.price,
    'price-desc': (a,b) => b.price - a.price,
  };
  return [...books].sort(compare[sort] ?? compare.title);
}


export function paginateBooks(books, page = 1, limit = 20) {
  const size = Math.max(1, Math.min(100, Math.trunc(Number(limit)) || 20));
  const number = Math.max(1, Math.trunc(Number(page)) || 1);
  return { items: books.slice((number - 1) * size, number * size), total: books.length, page: number, limit: size };
}


export function listCategories(books) {
  return [...new Set(books.map(b => b.category).filter(Boolean))].sort((a,b) => a.localeCompare(b));
}


export function catalogueStats(books) {
  const totalPrice = books.reduce((sum, b) => sum + b.price, 0);
  return { count: books.length, totalPrice, averagePrice: books.length ? totalPrice / books.length : 0 };
}


export function priceBounds(books) {
  if (!books.length) return null;
  return { min: Math.min(...books.map(b => b.price)), max: Math.max(...books.map(b => b.price)) };
}


export function queryBooks(books, query = {}) {
  let result = searchBooks(books, query.q);
  result = filterCategory(result, query.category);
  result = filterAuthor(result, query.author);
  result = filterPrice(result, query.min === undefined ? 0 : Number(query.min), query.max === undefined ? Infinity : Number(query.max));
  return paginateBooks(sortBooks(result, query.sort), query.page, query.limit);
}

