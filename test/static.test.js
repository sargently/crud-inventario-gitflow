'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer } = require('./helpers');

test('GET / sirve la interfaz web', async () => {
  const s = await startTestServer();
  const res = await fetch(`${s.base}/`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Inventario de productos/);
  await s.close();
});

test('no permite salir de /public (path traversal)', async () => {
  const s = await startTestServer();
  const res = await fetch(`${s.base}/..%2Fpackage.json`);
  assert.equal(res.status, 404);
  await s.close();
});
