'use strict';
const API = '/api/products';
const $ = (id) => document.getElementById(id);
const form = $('form');

async function request(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const body = await res.json();
  if (!res.ok) throw new Error((body.errors || [body.error]).join(', '));
  return body;
}

function escapeHtml(text) {
  const el = document.createElement('div');
  el.textContent = text;
  return el.innerHTML;
}

async function load() {
  const q = encodeURIComponent($('search').value);
  const products = await request(`${API}?q=${q}`);
  $('rows').innerHTML = products.map((p) => `
    <tr>
      <td>${escapeHtml(p.name)}</td>
      <td>${escapeHtml(p.category)}</td>
      <td>$${Number(p.price).toFixed(2)}</td>
      <td>${p.stock}</td>
      <td>
        <button class="secondary" data-edit="${p.id}">Editar</button>
        <button class="danger" data-delete="${p.id}">Eliminar</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="5">Sin productos</td></tr>';
}

function resetForm() {
  form.reset();
  $('id').value = '';
  $('save').textContent = 'Agregar';
  $('cancel').hidden = true;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  $('msg').textContent = '';
  const id = $('id').value;
  const data = {
    name: $('name').value,
    category: $('category').value,
    price: $('price').value,
    stock: $('stock').value,
  };
  try {
    await request(id ? `${API}/${id}` : API, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    resetForm();
    await load();
  } catch (err) {
    $('msg').textContent = err.message;
  }
});

$('rows').addEventListener('click', async (e) => {
  const editId = e.target.dataset.edit;
  const deleteId = e.target.dataset.delete;
  if (editId) {
    const p = await request(`${API}/${editId}`);
    $('id').value = p.id;
    $('name').value = p.name;
    $('category').value = p.category;
    $('price').value = p.price;
    $('stock').value = p.stock;
    $('save').textContent = 'Guardar cambios';
    $('cancel').hidden = false;
  }
  if (deleteId && confirm('¿Eliminar este producto?')) {
    await request(`${API}/${deleteId}`, { method: 'DELETE' });
    await load();
  }
});

$('cancel').addEventListener('click', resetForm);
$('search').addEventListener('input', load);
load();
