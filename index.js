'use strict';

/**
 * A simple LRU (Least Recently Used) cache with TTL (Time To Live) support.
 */
class LRUCache {
  /**
   * Creates an instance of LRUCache.
   * @param {number} [capacity=100] - The maximum number of items to store in the cache.
   */
  constructor(capacity = 100) {
    /** @private */
    this.capacity = capacity;
    /** @private */
    this.cache = new Map();
  }

  /**
   * Retrieves an item from the cache.
   * @param {string} key - The key of the item to retrieve.
   * @returns {*} The value associated with the key, or undefined if not found or expired.
   */
  get(key) {
    const entry = this.cache.get(key);
    if (!entry) return undefined;

    if (entry.expires && entry.expires < Date.now()) {
      this.cache.delete(key);
      return undefined;
    }

    // Move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  /**
   * Adds or updates an item in the cache.
   * @param {string} key - The key of the item.
   * @param {*} value - The value to store.
   * @param {number} [ttl] - Time to live in milliseconds.
   */
  set(key, value, ttl) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Evict the least recently used item (the first item in the Map)
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    const expires = ttl ? Date.now() + ttl : null;
    this.cache.set(key, { value, expires });
  }

  /**
   * Checks if a key exists in the cache and is not expired.
   * @param {string} key - The key to check.
   * @returns {boolean} True if the key exists and is not expired, false otherwise.
   */
  has(key) {
    const entry = this.cache.get(key);
    if (!entry) return false;

    if (entry.expires && entry.expires < Date.now()) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Deletes an item from the cache.
   * @param {string} key - The key of the item to delete.
   * @returns {boolean} True if an element in the Map object existed and has been removed, or false if the element does not exist.
   */
  delete(key) {
    return this.cache.delete(key);
  }

  /**
   * Clears all items from the cache.
   */
  clear() {
    this.cache.clear();
  }

  /**
   * Returns the number of items currently in the cache.
   * @type {number}
   */
  get size() {
    return this.cache.size;
  }
}

module.exports = { LRUCache };
