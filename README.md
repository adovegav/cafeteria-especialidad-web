# Origen & Tueste — Sistema de Gestión de Cafetería de Especialidad

Aplicación web multipágina desarrollada con **HTML5**, **CSS3** y **JavaScript ligero** (`localStorage`) para la gestión operativa de una cafetería de especialidad: control de acceso, panel de métricas, catálogo de productos, registro de inventario y pedidos vinculados.

## Páginas del Sistema

1. **`index.html` — Login**: Acceso al sistema con validación de credenciales y sesión activa.
2. **`dashboard.html` — Dashboard Principal**: Resumen ejecutivo con KPIs en tiempo real, distribución por categorías y últimos pedidos.
3. **`productos.html` — Catálogo de Productos**: Listado de cafés de especialidad, métodos filtrados, bebidas frías, pastelería y grano en bolsa con búsqueda y filtros.
4. **`registrar-producto.html` — Registrar Producto**: Formulario de alta de nuevos productos con vista previa en vivo y validaciones.
5. **`pedidos.html` — Registro de Pedidos / Ventas**: Historial de ventas enlazadas directamente a cada producto del catálogo por SKU.
6. **`registrar-pedido.html` — Registrar Pedido / Venta**: Formulario de venta vinculado al catálogo de productos con cálculo automático de totales y descuento de stock.

## Estructura de Ramas (Git Flow)

- `master`: Versión estable de producción.
- `develop`: Rama de integración continua.
- `feature/*`: Ramas de desarrollo por módulo integradas mediante Pull Requests.
