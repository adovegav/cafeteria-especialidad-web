# Origen & Tueste - Sistema de Gestión para Cafetería

Proyecto web para el Módulo 1 de la Maestría en Ingeniería de Software. Es una aplicación de 6 páginas hecha con HTML, CSS y JavaScript usando `localStorage` para simular la operación diaria de una cafetería de especialidad (carta de productos, inventario y pedidos).

## Páginas incluidas

1. `index.html`: Pantalla de inicio de sesión con validación de formulario y datos de prueba (`barista@origentueste.com` / `cafe2026`).
2. `dashboard.html`: Resumen principal con indicadores de ventas, gráfico de barras por categoría, alertas de reposición y últimos pedidos.
3. `productos.html`: Catálogo de cafés, métodos filtrados, pastelería y grano en bolsa. Permite buscar, filtrar por categoría, alternar entre vista de tabla o tarjetas y reponer stock.
4. `registrar-producto.html`: Formulario para dar de alta nuevos productos con código SKU, precio, stock inicial y vista previa.
5. `pedidos.html`: Lista de pedidos vinculados a cada producto por su SKU, cambio de estado (`En barra`, `Preparado`, `Entregado`) y ticket imprimible.
6. `registrar-pedido.html`: Formulario de venta conectado al catálogo que calcula el total y descuenta el stock disponible al guardar.

## Cómo probarlo

Clona el repositorio y abre `index.html` en cualquier navegador web:

```bash
git clone https://github.com/adovegav/cafeteria-especialidad-web.git
```

## Ramas del repositorio

- `master`: rama principal
- `develop`: rama de integración
- `feature/*` y `fix/*`: ramas de desarrollo integradas mediante Pull Requests
