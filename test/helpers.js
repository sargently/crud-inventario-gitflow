'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../src/server');

/** Levanta el servidor en un puerto libre con un archivo de datos temporal. */
async function startTestServer() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crud-'));
  const server = createApp({ dataFile: path.join(dir, 'products.json') });
  await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://localhost:${server.address().port}`;
  return {
    base,
    close: () => new Promise((resolve) => server.close(() => {
      fs.rmSync(dir, { recursive: true, force: true });
      resolve();
    })),
  };
}

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

module.exports = { startTestServer, json };
