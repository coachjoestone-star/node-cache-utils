const { LRUCache } = require('../index');
const assert = require('assert');

function testLRUCapacity() {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);

  console.log('Cache size:', cache.size);
  assert.strictEqual(cache.size, 2, 'Cache size should be 2');
  assert.strictEqual(cache.has('a'), false, 'Key "a" should have been evicted');
  assert.strictEqual(cache.has('b'), true, 'Key "b" should be in cache');
  assert.strictEqual(cache.has('c'), true, 'Key "c" should be in cache');
  console.log('testLRUCapacity passed!');
}

function testLRUOrder() {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);

  // Access 'a', making it most recently used
  cache.get('a');

  // Add 'c', which should evict 'b' (least recently used)
  cache.set('c', 3);

  assert.strictEqual(cache.has('b'), false, 'Key "b" should have been evicted');
  assert.strictEqual(cache.has('a'), true, 'Key "a" should be in cache');
  assert.strictEqual(cache.has('c'), true, 'Key "c" should be in cache');
  console.log('testLRUOrder passed!');
}

function testLRUUpdateOrder() {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);

  // Update 'a', making it most recently used
  cache.set('a', 11);

  // Add 'c', which should evict 'b'
  cache.set('c', 3);

  assert.strictEqual(cache.has('b'), false, 'Key "b" should have been evicted');
  assert.strictEqual(cache.has('a'), true, 'Key "a" should be in cache');
  assert.strictEqual(cache.get('a'), 11, 'Key "a" should have updated value');
  console.log('testLRUUpdateOrder passed!');
}

async function testLRUTTL() {
  const cache = new LRUCache(2);
  cache.set('a', 1, 100); // 100ms TTL
  cache.set('b', 2);

  assert.strictEqual(cache.get('a'), 1, 'Key "a" should be in cache initially');
  assert.strictEqual(cache.has('a'), true, 'Key "a" should exist initially');

  // Wait for TTL to expire
  await new Promise(resolve => setTimeout(resolve, 150));

  assert.strictEqual(cache.get('a'), undefined, 'Key "a" should have expired');
  assert.strictEqual(cache.has('a'), false, 'Key "a" should not exist after expiration');
  assert.strictEqual(cache.size, 1, 'Cache size should be 1 after expiration');
  assert.strictEqual(cache.has('b'), true, 'Key "b" should still be in cache');
  console.log('testLRUTTL passed!');
}

(async () => {
  try {
    testLRUCapacity();
    testLRUOrder();
    testLRUUpdateOrder();
    await testLRUTTL();
  } catch (err) {
    console.error('Test failed:', err.message);
    process.exit(1);
  }
})();
