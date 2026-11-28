'use strict';
const http = require('node:http');
const path = require('node:path');
const { ProductStore } = require('./store');
const { validateProduct } = require('./validate');
const { send, readJson } = require('./http-utils');

function createApp({ dataFile = path.join(__dirname, '..', 'data', 'products.json') } = {}) {
  const store = new ProductStore(dataFile);

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const parts = url.pathname.split('/').filter(Boolean);

    try {
      if (parts[0] === 'api' && parts[1] === 'products' && parts.length === 2) {
        // CREATE
        if (req.method === 'POST') {
          const { errors, value } = validateProduct(await readJson(req));
          if (errors.length) return send(res, 400, { errors });
          return send(res, 201, store.create(value));
        }
        return send(res, 405, { error: 'Método no permitido' });
      }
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
