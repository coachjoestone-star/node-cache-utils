'use strict';

/**
 * A simple Least Recently Used (LRU) cache implementation using a Map.
 */
class LRUCache {
  /**
   * @param {number} [capacity=100] - The maximum number of entries allowed in the cache.
   */
  constructor(capacity = 100) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  /**
   * Retrieves an item from the cache and marks it as recently used.
   * @param {*} key - The key to retrieve.
   * @returns {*} The cached value or undefined if not found or expired.
   */
  get(key) {
    if (!this.has(key)) return undefined;
    const entry = this.cache.get(key);
    // Move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  /**
   * Adds or updates an item in the cache.
   * @param {*} key - The key to store the value under.
   * @param {*} value - The value to store.
   * @param {number} [ttl] - Time to live in milliseconds.
   */
  set(key, value, ttl) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity && this.capacity > 0) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    if (this.capacity > 0) {
      this.cache.set(key, { value, expires: ttl ? Date.now() + ttl : null });
    }
  }

  /**
   * Checks if a key exists in the cache without updating its recently used status.
   * @param {*} key - The key to check.
   * @returns {boolean} True if the key exists and has not expired, false otherwise.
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
   * @param {*} key - The key to delete.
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
   * Returns the current number of items in the cache.
   * @type {number}
   */
  get size() {
    return this.cache.size;
  }
}

module.exports = { LRUCache };
