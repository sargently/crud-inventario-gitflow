'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

/** Persistencia simple de productos en un archivo JSON. */
class ProductStore {
  #file;
  #items;

  constructor(file) {
    this.#file = file;
    this.#items = this.#load();
  }

  #load() {
    try {
      return JSON.parse(fs.readFileSync(this.#file, 'utf8'));
    } catch {
      return [];
    }
  }

  #save() {
    fs.mkdirSync(path.dirname(this.#file), { recursive: true });
    fs.writeFileSync(this.#file, JSON.stringify(this.#items, null, 2));
  }

  create(data) {
    const now = new Date().toISOString();
    const product = { id: randomUUID(), ...data, createdAt: now, updatedAt: now };
    this.#items.push(product);
    this.#save();
    return product;
  }
}

module.exports = { ProductStore };
