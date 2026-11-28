'use strict';

/**
 * Valida y normaliza los datos de un producto.
 * Devuelve { errors: string[], value: object }.
 */
function validateProduct(body) {
  const errors = [];
  const data = body && typeof body === 'object' ? body : {};

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  if (!name) errors.push('name es obligatorio');

  const price = Number(data.price);
  if (data.price === undefined || data.price === null || data.price === '' || Number.isNaN(price) || price < 0) {
    errors.push('price debe ser un número mayor o igual a 0');
  }

  const stock = Number(data.stock);
  if (data.stock === undefined || data.stock === null || data.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errors.push('stock debe ser un entero mayor o igual a 0');
  }

  const category = typeof data.category === 'string' ? data.category.trim() : '';

  return { errors, value: { name, price, stock, category } };
}

module.exports = { validateProduct };
