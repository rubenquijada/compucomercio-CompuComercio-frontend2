import { Routes } from '@angular/router';

/**
 * Configuración de rutas de la aplicación traducida al español.
 * Utiliza carga diferida (lazy loading) para optimizar el rendimiento.
 */
export const rutas: Routes = [
    {
        path: '',
        loadComponent: () => import('../paginas/inicio/inicio.componente').then(m => m.PaginaInicio)
    },
    {
        path: 'categoria/:id',
        loadComponent: () => import('../paginas/productos/productos-pagina.componente').then(m => m.PaginaProductos)
    },
    {
        path: 'busqueda',
        loadComponent: () => import('../paginas/busqueda/busqueda-pagina.componente').then(m => m.PaginaBusqueda)
    },
    {
        path: 'producto/:id',
        loadComponent: () => import('../paginas/detalle-producto/detalle-producto-pagina.componente').then(m => m.PaginaDetalleProducto)
    },
    {
        path: 'carrito',
        loadComponent: () => import('../paginas/carrito/carrito-pagina.componente').then(m => m.PaginaCarrito)
    },
    {
        path: 'pago',
        loadComponent: () => import('../paginas/pago/pago-disposicion.componente').then(m => m.ComponenteDisposicionPago),
        children: [
            { path: '', redirectTo: 'paso-1', pathMatch: 'full' },
            {
                path: 'paso-1',
                loadComponent: () => import('../paginas/pago/ui/pago-resumen.componente').then(m => m.ComponenteResumenPago)
            },
            {
                path: 'paso-2',
                loadComponent: () => import('../paginas/pago/ui/pago-confirmar.componente').then(m => m.ComponenteConfirmarPago)
            },
            {
                path: 'paso-3',
                loadComponent: () => import('../paginas/pago/ui/pago-pago.componente').then(m => m.ComponentePagoFinal)
            },
            {
                path: 'exito',
                loadComponent: () => import('../paginas/pago/ui/pago-exito.componente').then(m => m.ComponentePagoExito)
            }
        ]
    }
];
