# Guía de Desarrollo - CompuComercio

Bienvenido a la documentación detallada de **CompuComercio**. Este documento describe la arquitectura, las convenciones de nomenclatura y las mejores prácticas del proyecto.

## Arquitectura del Proyecto

El proyecto sigue una estructura basada en dominios y responsabilidades claras:

### 1. Núcleo (`src/app/nucleo/`)
Contiene la lógica central de la aplicación que es compartida globalmente.
- **Servicios (`servicios/`):**
  - `ServicioCarrito`: Gestiona el estado de los artículos, subtotales e impuestos mediante Signals.
  - `ServicioPago`: Controla el flujo del proceso de pago y la información del cliente.
  - `ServicioVistaRapida`: Gestiona la visibilidad del modal de detalle rápido.
- **Configuración (`aplicacion.config.ts`):** Configuración global de Angular, incluyendo rutas y SSR.

### 2. Páginas (`src/app/paginas/`)
Cada directorio representa una ruta principal de la aplicación.
- `inicio/`: Página de inicio con banners, categorías y productos destacados.
- `productos/`: Listado de categorías con filtros laterales.
- `busqueda/`: Resultados de búsqueda con chips interactivos.
- `detalle-producto/`: Información detallada, reseñas y productos relacionados.
- `carrito/`: Gestión de la bolsa de compras.
- `pago/`: Flujo de checkout con disposición propia (`pago-disposicion`).

### 3. Componentes Compartidos (`src/app/compartido/`)
Componentes UI de bajo nivel y utilidades que no pertenecen a una página específica, como el modal de `VistaRapida`.

## Convenciones de Nomenclatura

Para mantener la consistencia en el proyecto:
- **Archivos:** `nombre-archivo.componente.ts`, `nombre-archivo.servicio.ts`, `nombre-archivo.rutas.ts`.
- **Clases:** `ComponenteNombre`, `ServicioNombre`, `PaginaNombre`.
- **Selectores:** `app-nombre-componente`, `app-pagina-nombre`.
- **Métodos:** Utilizar prefijos como `al` (para eventos, ej: `alHacerClick`) u nombres descriptivos en español.

## Estado de la Aplicación (Angular Signals)

Se ha priorizado el uso de **Signals** sobre RxJS para el estado sincronizado de la UI:
- El `ServicioCarrito` utiliza señales computadas (`computed`) para calcular totales en tiempo real sin suscripciones manuales.
- El `ServicioVistaRapida` expone señales de sólo lectura para que los componentes reaccionen al cambio de producto seleccionado.

## Comandos de Desarrollo

- `npm run build`: Genera el bundle de producción incluyendo SSR.
- `npm run watch`: Compilación continua durante el desarrollo.
- `npm run serve:ssr:mi-app`: Inicia el servidor de Node.js para el renderizado en servidor.
