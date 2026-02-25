# CompuComercio 🚀

Este proyecto es una plataforma de comercio electrónico moderna. Utiliza Angular v20, Signals para la gestión de estado y renderizado en el lado del servidor (SSR).

## Características Principales

- **Gestión de Carrito:** Implementada con Angular Signals para una reactividad eficiente.
- **Proceso de Pago (Checkout):** Un flujo de varios pasos (resumen, confirmación, pago y éxito).
- **Vista Rápida:** Modal de detalle de producto integrado en listas y parrillas.
- **Búsqueda Dinámica:** Sistema de búsqueda con sugerencias y filtros laterales.
- **Arquitectura en Español:** Todos los servicios, componentes y rutas utilizan nomenclatura en español (`nucleo/servicios`, `paginas`, `disposicion`).

## Inicio Rápido

Para iniciar el servidor de desarrollo local, ejecute:

```bash
npm run start
```

O utilizando el CLI de Angular directamente:

```bash
ng serve
```

Navegue a `http://localhost:4200/`. La aplicación se recargará automáticamente al modificar los archivos fuente.

## Comandos Útiles

### Generación de Código
Para generar un nuevo componente, servicio o módulo:
```bash
ng generate component nombre-del-componente
```

### Construcción (Build)
Para compilar el proyecto y generar los artefactos en el directorio `dist/`:
```bash
npm run build
```

## Estructura del Proyecto

- `src/app/nucleo/`: Reglas de negocio, servicios globales (Carrito, Pago) y configuración.
- `src/app/paginas/`: Componentes de página (Inicio, Productos, Búsqueda, etc.).
- `src/app/compartido/`: Componentes y utilidades reutilizables.
- `src/app/disposicion/`: Layouts principales de la aplicación.

---

Para más detalles, consulte la [Guía de Desarrollo](./Guia.md).
