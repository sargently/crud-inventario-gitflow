# CRUD Inventario – Git Flow

Proyecto de la **Tarea 3 – Uso de Git y Git Flow** (Programación III, ITLA).

CRUD de productos de inventario: API REST en Node.js (sin dependencias externas) y una interfaz web simple.

## Requisitos
- Node.js 18 o superior

## Ejecutar
```bash
npm start        # http://localhost:3000
npm test         # pruebas con node:test
```

Los datos se guardan en `data/products.json` (se crea automáticamente).

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/products` | Crear producto |
| `GET` | `/api/products` | Listar (filtro opcional `?q=`) |
| `GET` | `/api/products/:id` | Obtener uno |
| `PUT` | `/api/products/:id` | Actualizar |
| `DELETE` | `/api/products/:id` | Eliminar |

Cuerpo de ejemplo:
```json
{ "name": "Martillo", "price": 350, "stock": 12, "category": "Herramientas" }
```

## Flujo Git Flow aplicado

| Rama | Propósito |
|------|-----------|
| `main` | Código estable / producción |
| `qa` | Pruebas de calidad |
| `dev` | Integración de desarrollo |
| `feature/*`, `hotfix/*` | Trabajo de cada funcionalidad |

Cada rama de trabajo se integró con tres Pull Requests: `→ dev`, `→ qa` y `→ main`.

| Rama | Funcionalidad |
|------|---------------|
| `feature/create-product` | Crear (POST), validación y almacenamiento |
| `feature/read-products` | Leer: listado, detalle y búsqueda |
| `feature/update-product` | Actualizar (PUT) |
| `feature/delete-product` | Eliminar (DELETE) |
| `feature/web-interface` | Interfaz web |
