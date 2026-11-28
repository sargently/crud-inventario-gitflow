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

  /** Lista productos; `q` filtra por nombre o categoría (sin distinguir mayúsculas). */
  list({ q } = {}) {
    const term = (q || '').trim().toLowerCase();
    if (!term) return [...this.#items];
    return this.#items.filter(
      (p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term),
    );
  }

  get(id) {
    return this.#items.find((p) => p.id === id) || null;
  }

  update(id, data) {
    const index = this.#items.findIndex((p) => p.id === id);
    if (index === -1) return null;
    const current = this.#items[index];
    this.#items[index] = { ...current, ...data, id, createdAt: current.createdAt, updatedAt: new Date().toISOString() };
    this.#save();
    return this.#items[index];
  }

  remove(id) {
    const index = this.#items.findIndex((p) => p.id === id);
    if (index === -1) return false;
    this.#items.splice(index, 1);
    this.#save();
    return true;
  }
}

module.exports = { ProductStore };
