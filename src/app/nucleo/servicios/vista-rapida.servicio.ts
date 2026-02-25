import { Injectable, signal } from '@angular/core';

/**
 * Interfaz que define el producto mostrado en la vista rápida.
 */
export interface ProductoVistaRapida {
    id: number | string;
    nombre: string;
    codigo: string;
    precio: number | string;
    calificacion?: number;
}

/**
 * Servicio para controlar el estado de la ventana emergente de vista rápida.
 */
@Injectable({
    providedIn: 'root'
})
export class ServicioVistaRapida {
    private senalEstaAbierto = signal(false);
    private senalProductoSeleccionado = signal<ProductoVistaRapida | null>(null);

    // Selectores públicos
    estaAbierto = this.senalEstaAbierto.asReadonly();
    productoSeleccionado = this.senalProductoSeleccionado.asReadonly();

    /**
     * Abre la vista rápida para un producto específico.
     * @param producto - El producto a mostrar.
     */
    abrir(producto: ProductoVistaRapida) {
        this.senalProductoSeleccionado.set(producto);
        this.senalEstaAbierto.set(true);
    }

    /**
     * Cierra la vista rápida.
     */
    cerrar() {
        this.senalEstaAbierto.set(false);
        // Esperar a que termine la animación de cierre antes de limpiar el producto
        setTimeout(() => this.senalProductoSeleccionado.set(null), 300);
    }
}
