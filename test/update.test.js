'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer, json } = require('./helpers');

const base = { name: 'Martillo', price: 350, stock: 12, category: 'Herramientas' };

test('PUT /api/products/:id actualiza un producto', async () => {
  const s = await startTestServer();
  const created = await (await fetch(`${s.base}/api/products`, json('POST', base))).json();
  const res = await fetch(`${s.base}/api/products/${created.id}`, json('PUT', { ...base, price: 400, stock: 5 }));
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.price, 400);
  assert.equal(body.stock, 5);
  assert.equal(body.id, created.id);
  assert.equal(body.createdAt, created.createdAt);
  await s.close();
});

test('PUT valida datos y responde 404 si no existe', async () => {
  const s = await startTestServer();
  const created = await (await fetch(`${s.base}/api/products`, json('POST', base))).json();
  const invalid = await fetch(`${s.base}/api/products/${created.id}`, json('PUT', { ...base, price: -5 }));
  const missing = await fetch(`${s.base}/api/products/xxx`, json('PUT', base));
  assert.equal(invalid.status, 400);
  assert.equal(missing.status, 404);
  await s.close();
});
