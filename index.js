'use strict';

/**
 * A simple Least Recently Used (LRU) Cache implementation.
 */
class LRUCache {
  /**
   * Creates an instance of LRUCache.
   * @param {number} [capacity=100] - The maximum number of items the cache can hold.
   */
  constructor(capacity = 100) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  /**
   * Retrieves an item from the cache.
   * @param {*} key - The key of the item to retrieve.
   * @returns {*} The cached value, or undefined if not found or expired.
   */
  get(key) {
    if (!this.cache.has(key)) return undefined;
    const entry = this.cache.get(key);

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
   * @param {*} key - The key of the item.
   * @param {*} value - The value to cache.
   * @param {number} [ttl] - Time to live in milliseconds.
   */
  set(key, value, ttl) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Evict least recently used (first item in Map)
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, { value, expires: ttl ? Date.now() + ttl : null });
  }

  /**
   * Checks if a key exists in the cache and is not expired.
   * @param {*} key - The key to check.
   * @returns {boolean} True if the key exists and is not expired, false otherwise.
   */
  has(key) {
    if (!this.cache.has(key)) return false;
    const entry = this.cache.get(key);
    if (entry.expires && entry.expires < Date.now()) {
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  /**
   * Deletes an item from the cache.
   * @param {*} key - The key of the item to delete.
   * @returns {boolean} True if an element in the LRUCache existed and has been removed, or false if the element does not exist.
   */
  delete(key) {
    return this.cache.delete(key);
  }

  /**
   * Removes all items from the cache.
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
