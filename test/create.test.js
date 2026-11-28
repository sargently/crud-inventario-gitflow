'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer, json } = require('./helpers');

test('POST /api/products crea un producto', async () => {
  const s = await startTestServer();
  const res = await fetch(`${s.base}/api/products`, json('POST', { name: 'Martillo', price: 350, stock: 12, category: 'Herramientas' }));
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.equal(body.name, 'Martillo');
  assert.ok(body.id);
  await s.close();
});

test('POST /api/products rechaza datos inválidos', async () => {
  const s = await startTestServer();
  const res = await fetch(`${s.base}/api/products`, json('POST', { name: '', price: -1, stock: 1.5 }));
  const body = await res.json();
  assert.equal(res.status, 400);
  assert.equal(body.errors.length, 3);
  await s.close();
});
