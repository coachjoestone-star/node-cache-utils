'use strict';

const assert = require('assert');
const { LRUCache } = require('../index');

async function testLRUCache() {
  console.log('Running LRUCache tests...');

  // Test basic set and get
  const cache = new LRUCache(2);
  cache.set('a', 1);
  assert.strictEqual(cache.get('a'), 1, 'Basic get failed');
  assert.strictEqual(cache.size, 1, 'Size should be 1');

  // Test capacity eviction
  cache.set('b', 2);
  cache.set('c', 3);
  assert.strictEqual(cache.get('a'), undefined, 'a should have been evicted');
  assert.strictEqual(cache.get('b'), 2, 'b should still be there');
  assert.strictEqual(cache.get('c'), 3, 'c should still be there');
  assert.strictEqual(cache.size, 2, 'Size should be 2');

  // Test LRU update on get
  cache.set('d', 4); // should evict 'b' (least recently used)
  assert.strictEqual(cache.get('b'), undefined, 'b should have been evicted');
  assert.strictEqual(cache.get('c'), 3, 'c should still be there');
  assert.strictEqual(cache.get('d'), 4, 'd should still be there');

  // Test TTL
  const ttlCache = new LRUCache(10);
  ttlCache.set('x', 100, 50); // 50ms TTL
  assert.strictEqual(ttlCache.get('x'), 100, 'x should be available');

  await new Promise(resolve => setTimeout(resolve, 100));
  assert.strictEqual(ttlCache.get('x'), undefined, 'x should have expired');
  console.log('TTL tests passed');

  // Test has
  cache.set('e', 5);
  assert.strictEqual(cache.has('e'), true, 'has(e) should be true');
  assert.strictEqual(cache.has('f'), false, 'has(f) should be false');

  // Test delete
  cache.delete('e');
  assert.strictEqual(cache.has('e'), false, 'delete(e) failed');

  // Test clear
  cache.set('g', 7);
  cache.clear();
  assert.strictEqual(cache.size, 0, 'clear failed');

  console.log('All tests passed!');
}

testLRUCache().catch(err => {
  console.error('Tests failed:', err);
  process.exit(1);
});
