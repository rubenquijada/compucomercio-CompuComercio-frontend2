import { Injectable, signal, computed } from '@angular/core';

/**
 * Interfaz que define la estructura de un artículo en el carrito.
 */
export interface ArticuloCarrito {
    id: string | number;
    nombre: string;
    codigo: string;
    precio: number;
    cantidad: number;
    imagen?: string;
    variante?: string;
}

/**
 * Servicio encargado de gestionar el estado del carrito de compras.
 * Utiliza Angular Signals para una reactividad eficiente.
 */
@Injectable({
    providedIn: 'root'
})
export class ServicioCarrito {
    // Señal privada que almacena los artículos del carrito
    private senalArticulosCarrito = signal<ArticuloCarrito[]>([]);

    // Selectores públicos (solo lectura)
    articulos = this.senalArticulosCarrito.asReadonly();

    // Total de productos en el carrito
    totalProductos = computed(() =>
        this.senalArticulosCarrito().reduce((acc, item) => acc + item.cantidad, 0)
    );

    // Subtotal de la compra (antes de envíos e impuestos)
    subtotal = computed(() =>
        this.senalArticulosCarrito().reduce((acc, item) => acc + (item.precio * item.cantidad), 0)
    );

    // Costo de envío (gratis si la compra supera los 500)
    envio = computed(() => this.subtotal() > 500 ? 0 : 15);

    // Impuesto estimado (15%)
    impuesto = computed(() => this.subtotal() * 0.15);

    // Total final de la orden
    totalTotal = computed(() => this.subtotal() + this.envio() + this.impuesto());

    /**
     * Agrega un producto al carrito o incrementa su cantidad si ya existe.
     * @param producto - El objeto del producto a agregar.
     * @param cantidad - La cantidad a agregar (por defecto 1).
     */
    agregarAlCarrito(producto: any, cantidad: number = 1) {
        const articulosActuales = this.senalArticulosCarrito();
        const articuloExistente = articulosActuales.find(item => item.id === producto.id);

        // Procesar el precio si viene como cadena (ej. "$299.00")
        const valorPrecio = typeof producto.precio === 'string'
            ? parseFloat(producto.precio.replace(/[^0-9.-]+/g, ""))
            : producto.precio;

        if (articuloExistente) {
            this.senalArticulosCarrito.update(items =>
                items.map(item =>
                    item.id === producto.id
                        ? { ...item, cantidad: item.cantidad + cantidad }
                        : item
                )
            );
        } else {
            const nuevoArticulo: ArticuloCarrito = {
                id: producto.id,
                nombre: producto.name || producto.nombre,
                codigo: producto.code || producto.codigo || producto.id,
                precio: valorPrecio,
                cantidad: cantidad,
                imagen: producto.image || producto.imagen
            };
            this.senalArticulosCarrito.update(items => [...items, nuevoArticulo]);
        }
    }

    /**
     * Actualiza la cantidad de un artículo específico.
     * @param id - Identificador del artículo.
     * @param cambio - Valor a sumar o restar a la cantidad.
     */
    actualizarCantidad(id: string | number, cambio: number) {
        this.senalArticulosCarrito.update(items =>
            items.map(item => {
                if (item.id === id) {
                    const nuevaCantidad = Math.max(1, item.cantidad + cambio);
                    return { ...item, cantidad: nuevaCantidad };
                }
                return item;
            })
        );
    }

    /**
     * Elimina un artículo del carrito.
     * @param id - Identificador del artículo a eliminar.
     */
    eliminarDelCarrito(id: string | number) {
        this.senalArticulosCarrito.update(items =>
            items.filter(item => item.id !== id)
        );
    }

    /**
     * Vacía completamente el carrito.
     */
    vaciarCarrito() {
        this.senalArticulosCarrito.set([]);
    }
}
