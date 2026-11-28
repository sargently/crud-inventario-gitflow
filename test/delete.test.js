'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer, json } = require('./helpers');

const base = { name: 'Martillo', price: 350, stock: 12, category: 'Herramientas' };

test('DELETE /api/products/:id elimina un producto', async () => {
  const s = await startTestServer();
  const created = await (await fetch(`${s.base}/api/products`, json('POST', base))).json();
  const del = await fetch(`${s.base}/api/products/${created.id}`, { method: 'DELETE' });
  const after = await fetch(`${s.base}/api/products/${created.id}`);
  assert.equal(del.status, 204);
  assert.equal(after.status, 404);
  await s.close();
});

test('DELETE responde 404 si el producto no existe', async () => {
  const s = await startTestServer();
  const res = await fetch(`${s.base}/api/products/no-existe`, { method: 'DELETE' });
  assert.equal(res.status, 404);
  await s.close();
});
