import test from 'node:test';
import assert from 'node:assert/strict';
import * as lib from './catalogue.js';

test('book text search', () => {
  assert.deepEqual(lib.searchBooks([{title:'Dune',author:'Herbert'}], ' HERB ').map(b=>b.title), ['Dune']);
});

test('category filtering', () => {
  assert.equal(lib.filterCategory([{category:'Fiction'},{category:'History'}], 'fiction').length, 1);
});

test('author filtering', () => {
  assert.equal(lib.filterAuthor([{author:'Ada Lovelace'},{author:'Jane'}], 'lovelace').length, 1);
});

test('price range filtering', () => {
  assert.deepEqual(lib.filterPrice([{price:0},{price:10},{price:20}], 0, 10), [{price:0},{price:10}]);
});

test('book sorting', () => {
  const books = [{title:'B',price:3},{title:'A',price:5}];
  assert.equal(lib.sortBooks(books,'price-desc')[0].price,5);
  assert.equal(books[0].title,'B');
});

test('catalogue pagination', () => {
  assert.deepEqual(lib.paginateBooks([1,2,3],2,2), {items:[3],total:3,page:2,limit:2});
});

test('category listing', () => {
  assert.deepEqual(lib.listCategories([{category:'B'},{category:'A'},{category:'B'}]), ['A','B']);
});

test('catalogue statistics', () => {
  assert.deepEqual(lib.catalogueStats([]), {count:0,totalPrice:0,averagePrice:0});
  assert.equal(lib.catalogueStats([{price:2},{price:4}]).averagePrice,3);
});

test('price bounds', () => {
  assert.equal(lib.priceBounds([]),null);
  assert.deepEqual(lib.priceBounds([{price:3},{price:8}]), {min:3,max:8});
});

test('combined catalogue queries', () => {
  const books = [{title:'Dune',author:'Herbert',category:'Fiction',price:5},{title:'Other',author:'X',category:'History',price:9}];
  assert.equal(lib.queryBooks(books,{q:'dune',category:'fiction'}).items[0].title,'Dune');
});

