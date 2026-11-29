# Origen & Tueste — Sistema de Gestión de Cafetería de Especialidad

Aplicación web multipágina desarrollada con **HTML5**, **CSS3** y **JavaScript ligero** (`localStorage`) para la gestión integral de una cafetería de especialidad: autenticación de baristas, dashboard de métricas operativas, catálogo de productos, registro de inventario y pedidos de clientes enlazados al catálogo.

> Proyecto desarrollado para el Módulo 1 de la Maestría en Ingeniería de Software.

---

## Páginas del Sistema (6 Vistas Completas)

| # | Archivo | Descripción Funcional |
| --- | --- | --- |
| 1 | `index.html` | **Login**: Pantalla dividida de acceso al sistema con validación de correo/contraseña, selector de turno, botón de autocompletado demo (`barista@origentueste.com` / `cafe2026`) y creación de sesión. |
| 2 | `dashboard.html` | **Dashboard Principal**: Panel tras el login con 4 KPIs dinámicos (productos en carta, pedidos registrados, ingresos totales y alertas de stock), gráfico CSS de ingresos por categoría, alertas de reposición y últimos pedidos. |
| 3 | `productos.html` | **Lista de Productos**: Catálogo de cafés de especialidad, métodos filtrados, bebidas frías, pastelería y grano en bolsa con métricas de inventario, filtros por categoría, búsqueda en tiempo real y enlace directo para vender cada producto. |
| 4 | `registrar-producto.html` | **Registrar Producto**: Formulario con validaciones de SKU único, precio y stock inicial, acompañado de una tarjeta de vista previa en vivo antes de guardar en `localStorage`. |
| 5 | `pedidos.html` | **Pedidos de Productos (Enlazados)**: Historial de ventas vinculadas por SKU a los productos del catálogo, con filtros por estado (`En barra`, `Preparado`, `Entregado`), buscador y acción rápida para marcar entrega. |
| 6 | `registrar-pedido.html` | **Registrar Pedido / Venta**: Formulario conectado dinámicamente al catálogo de productos; calcula automáticamente el total, valida existencias disponibles y descuenta el stock al confirmar la venta. |

---

## Arquitectura y Tecnologías Utilizadas

- **HTML5 Semántico**: Uso de `<aside>`, `<header>`, `<main>`, `<section>`, `<article>`, `<nav>` y formularios accesibles.
- **CSS3 Moderno (`css/styles.css`)**: Variables CSS (`--bg-cream`, `--bg-espresso`, `--accent-copper`, etc.), CSS Grid y Flexbox, diseño responsivo para escritorio/móvil, gráficos de barras CSS y estados `:focus-visible`.
- **JavaScript Modular (`js/app.js`)**: Datos semilla realistas (cafés bolivianos de Caranavi y Yungas, pastelería artesanal y grano en bolsa), persistencia local con `localStorage`, gestión de sesión y notificaciones tipo *toast*.

---

## Ejecución Local

No requiere dependencias ni servidor obligatorio:

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/adovegav/cafeteria-especialidad-web.git
   ```
2. Abrir `index.html` directamente en cualquier navegador moderno (Chrome, Edge, Firefox) o usando *Live Server*.
3. Usar el botón **Autocompletar** o ingresar `barista@origentueste.com` / `cafe2026`.

---

## Flujo de Trabajo Git

- `master`: Rama principal estable.
- `develop`: Rama de integración continua.
- `feature/login-dashboard`: Módulo de autenticación y panel de control.
- `feature/productos-pedidos`: Módulo de catálogo, registro de productos y pedidos vinculados.
- `feature/documentacion`: Mejoras de accesibilidad CSS y documentación del proyecto.
