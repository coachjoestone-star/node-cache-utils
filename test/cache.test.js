'use strict';

const assert = require('assert');
const { LRUCache } = require('../index');

function testBasic() {
  console.log('Testing basic set/get...');
  const cache = new LRUCache(2);
  cache.set('a', 1);
  const val = cache.get('a');
  assert.strictEqual(val, 1, `Expected 1, got ${JSON.stringify(val)}`);
  assert.strictEqual(cache.size, 1);
  console.log('Basic set/get passed.');
}

function testCapacity() {
  console.log('Testing capacity eviction...');
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3); // Should evict 'a'
  assert.strictEqual(cache.has('a'), false, 'a should have been evicted');
  assert.strictEqual(cache.has('b'), true, 'b should still be there');
  assert.strictEqual(cache.has('c'), true, 'c should be there');
  assert.strictEqual(cache.size, 2);
  console.log('Capacity eviction passed.');
}

function testLRU() {
  console.log('Testing LRU logic...');
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.get('a'); // Mark 'a' as recently used
  cache.set('c', 3); // Should evict 'b'
  assert.strictEqual(cache.has('b'), false, 'b should have been evicted');
  assert.strictEqual(cache.has('a'), true, 'a should still be there');
  console.log('LRU logic passed.');
}

function testTTL() {
  console.log('Testing TTL expiration...');
  const cache = new LRUCache(2);
  cache.set('a', 1, 100); // 100ms TTL
  assert.strictEqual(cache.get('a'), 1);

  setTimeout(() => {
    assert.strictEqual(cache.get('a'), undefined, 'a should have expired');
    assert.strictEqual(cache.has('a'), false, 'has(a) should be false after expiration');
    console.log('TTL expiration passed.');
  }, 200);
}

function testDeleteClear() {
  console.log('Testing delete and clear...');
  const cache = new LRUCache(10);
  cache.set('a', 1);
  cache.set('b', 2);
  assert.strictEqual(cache.size, 2);
  cache.delete('a');
  assert.strictEqual(cache.has('a'), false);
  assert.strictEqual(cache.size, 1);
  cache.clear();
  assert.strictEqual(cache.size, 0);
  console.log('Delete and clear passed.');
}

try {
  testBasic();
  testCapacity();
  testLRU();
  testDeleteClear();
  testTTL();
} catch (err) {
  console.error('Test failed!');
  console.error(err);
  process.exit(1);
}
