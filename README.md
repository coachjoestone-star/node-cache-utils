# node-cache-utils

Simple Node.js caching utilities.

## Installation

```bash
npm install node-cache-utils
```

## Usage

```javascript
const { LRUCache } = require('node-cache-utils');

// Create a cache with a capacity of 2
const cache = new LRUCache(2);

// Set some values
cache.set('key1', 'value1');
cache.set('key2', 'value2');

console.log(cache.get('key1')); // 'value1'

// This will evict 'key2' because 'key1' was recently accessed
cache.set('key3', 'value3');

console.log(cache.has('key2')); // false
console.log(cache.get('key3')); // 'value3'

// You can also set a TTL (Time To Live) in milliseconds
cache.set('key4', 'value4', 100); // Expires in 100ms
```

## API

### LRUCache

#### `new LRUCache(capacity)`
Creates a new LRUCache instance with the specified capacity (default: 100).

#### `set(key, value, [ttl])`
Adds or updates an item in the cache. Optional `ttl` in milliseconds.

#### `get(key)`
Retrieves an item from the cache. Returns `undefined` if not found or expired.

#### `has(key)`
Checks if a key exists in the cache and is not expired.

#### `delete(key)`
Removes an item from the cache.

#### `clear()`
Removes all items from the cache.

#### `size` (property)
Returns the current number of items in the cache.
