import { Injectable, signal, computed } from '@angular/core';

/**
 * Interfaz para los métodos de envío disponibles.
 */
export interface MetodoEnvio {
    id: string;
    nombre: string;
    precio: number;
    fechaEntrega: string;
}

/**
 * Interfaz para la dirección de envío del usuario.
 */
export interface DireccionUsuario {
    nombre: string;
    calle: string;
    ciudad: string;
    estado: string;
    codigoPostal: string;
    telefono: string;
}

/**
 * Servicio que gestiona el proceso de pago y checkout.
 */
@Injectable({
    providedIn: 'root'
})
export class ServicioPago {
    // Datos de ejemplo para la fase inicial de desarrollo
    private senalDireccion = signal<DireccionUsuario>({
        nombre: 'Nombre Apellido',
        calle: 'Calle de Ejemplo 123',
        ciudad: 'Ciudad',
        estado: 'CA',
        codigoPostal: '12345',
        telefono: '+1 (123) 456-7890'
    });

    private metodosEnvio: MetodoEnvio[] = [
        { id: 'estandar', nombre: 'Estándar', precio: 0, fechaEntrega: 'Entrega para el 28 de abr.' },
        { id: 'express', nombre: 'Rápido', precio: 1.50, fechaEntrega: 'Entrega para el 25 de abr.' }
    ];

    private senalIdEnvioSeleccionado = signal<string>('estandar');
    private senalPasoActual = signal<number>(1);

    // Selectores públicos
    direccion = this.senalDireccion.asReadonly();
    pasoActual = this.senalPasoActual.asReadonly();

    metodosEnvioDisponibles = signal(this.metodosEnvio).asReadonly();

    metodoEnvioSeleccionado = computed(() =>
        this.metodosEnvio.find(m => m.id === this.senalIdEnvioSeleccionado()) || this.metodosEnvio[0]
    );

    /**
     * Cambia el paso actual del proceso de checkout.
     * @param paso - Número del paso.
     */
    establecerPaso(paso: number) {
        this.senalPasoActual.set(paso);
    }

    /**
     * Selecciona un método de envío.
     * @param id - Identificador del método.
     */
    establecerMetodoEnvio(id: string) {
        this.senalIdEnvioSeleccionado.set(id);
    }

    /**
     * Actualiza la dirección de envío registrada.
     * @param direccion - El nuevo objeto de dirección.
     */
    actualizarDireccion(direccion: DireccionUsuario) {
        this.senalDireccion.set(direccion);
    }
}
