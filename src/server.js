'use strict';
const http = require('node:http');
const path = require('node:path');
const { ProductStore } = require('./store');
const { validateProduct } = require('./validate');
const { send, readJson } = require('./http-utils');
const { serveStatic } = require('./static');

function createApp({ dataFile = path.join(__dirname, '..', 'data', 'products.json') } = {}) {
  const store = new ProductStore(dataFile);

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const parts = url.pathname.split('/').filter(Boolean);

    try {
      if (parts[0] === 'api' && parts[1] === 'products') {
        const id = parts[2];

        if (parts.length === 2) {
          // READ (lista, con filtro opcional ?q=)
          if (req.method === 'GET') return send(res, 200, store.list({ q: url.searchParams.get('q') }));
          // CREATE
          if (req.method === 'POST') {
            const { errors, value } = validateProduct(await readJson(req));
            if (errors.length) return send(res, 400, { errors });
            return send(res, 201, store.create(value));
          }
        }

        if (parts.length === 3) {
          // READ (uno)
          if (req.method === 'GET') {
            const product = store.get(id);
            return product ? send(res, 200, product) : send(res, 404, { error: 'Producto no encontrado' });
          }
          // UPDATE
          if (req.method === 'PUT') {
            const { errors, value } = validateProduct(await readJson(req));
            if (errors.length) return send(res, 400, { errors });
            const updated = store.update(id, value);
            return updated ? send(res, 200, updated) : send(res, 404, { error: 'Producto no encontrado' });
          }
          // DELETE
          if (req.method === 'DELETE') {
            return store.remove(id) ? send(res, 204) : send(res, 404, { error: 'Producto no encontrado' });
          }
        }
        return send(res, 405, { error: 'Método no permitido' });
      }
      if (serveStatic(req, res, url.pathname)) return;
      return send(res, 404, { error: 'No encontrado' });
    } catch (err) {
      return send(res, 400, { error: err.message });
    }
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => console.log(`Servidor en http://localhost:${port}`));
}

module.exports = { createApp };
