'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer, json } = require('./helpers');

async function seed(base) {
  const items = [
    { name: 'Martillo', price: 350, stock: 12, category: 'Herramientas' },
    { name: 'Cemento', price: 480, stock: 40, category: 'Construcción' },
  ];
  const created = [];
  for (const it of items) created.push(await (await fetch(`${base}/api/products`, json('POST', it))).json());
  return created;
}

test('GET /api/products lista todos los productos', async () => {
  const s = await startTestServer();
  await seed(s.base);
  const list = await (await fetch(`${s.base}/api/products`)).json();
  assert.equal(list.length, 2);
  await s.close();
});

test('GET /api/products?q= filtra por nombre o categoría', async () => {
  const s = await startTestServer();
  await seed(s.base);
  const byName = await (await fetch(`${s.base}/api/products?q=marti`)).json();
  const byCat = await (await fetch(`${s.base}/api/products?q=construc`)).json();
  assert.equal(byName.length, 1);
  assert.equal(byCat[0].name, 'Cemento');
  await s.close();
});

test('GET /api/products/:id devuelve uno o 404', async () => {
  const s = await startTestServer();
  const [a] = await seed(s.base);
  const ok = await fetch(`${s.base}/api/products/${a.id}`);
  const missing = await fetch(`${s.base}/api/products/no-existe`);
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).name, 'Martillo');
  assert.equal(missing.status, 404);
  await s.close();
});
