const assert = require('assert');
const { LRUCache } = require('../index');

async function runTests() {
  console.log('Running tests...');

  // 1. Basic set and get
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  assert.strictEqual(cache.get('a'), 1);
  // Now 'a' is MRU, 'b' is LRU
  console.log('Test 1 passed: Basic set and get');

  // 2. Capacity-based eviction
  cache.set('c', 3);
  // 'b' was the LRU, so 'b' should be evicted
  assert.strictEqual(cache.has('b'), false, 'b should be evicted');
  assert.strictEqual(cache.get('a'), 1, 'a should still be there');
  assert.strictEqual(cache.get('c'), 3, 'c should be there');
  assert.strictEqual(cache.size, 2);
  console.log('Test 2 passed: Capacity-based eviction');

  // 3. TTL-based lazy eviction
  cache.set('d', 4, 100);
  assert.strictEqual(cache.get('d'), 4);

  await new Promise(resolve => setTimeout(resolve, 150));

  assert.strictEqual(cache.has('d'), false, 'd should be expired (has)');
  assert.strictEqual(cache.get('d'), undefined, 'd should be expired (get)');
  console.log('Test 3 passed: TTL-based lazy eviction');

  // 4. Update existing key
  cache.set('a', 10);
  assert.strictEqual(cache.get('a'), 10);
  assert.strictEqual(cache.size, 2);
  console.log('Test 4 passed: Update existing key');

  // 5. Delete and clear
  cache.delete('a');
  assert.strictEqual(cache.has('a'), false);
  assert.strictEqual(cache.size, 1);
  cache.clear();
  assert.strictEqual(cache.size, 0);
  console.log('Test 5 passed: Delete and clear');

  console.log('All tests passed!');
}

runTests().catch(err => {
  console.error('Tests failed:');
  console.error(err);
  process.exit(1);
});
