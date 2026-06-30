'use strict';

class LRUCache {
  constructor(capacity = 100) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key);
    // Move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key, value, ttl) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    // BUG: doesn't check capacity before adding
    this.cache.set(key, { value, expires: ttl ? Date.now() + ttl : null });
  }

  has(key) {
    return this.cache.has(key);
  }

  delete(key) {
    return this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }

  get size() {
    return this.cache.size;
  }
}

module.exports = { LRUCache };
