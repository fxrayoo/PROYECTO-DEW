import {
    Sesion
}

from "../modelos/sesion.js";

export class GestorRegistros {
    private sesiones: Sesion[];

    constructor() {
        this.sesiones = [];
    }

    agregar(sesion: Sesion): void {
        this.sesiones.push(sesion);
    }

    eliminar(id: number): void {
        const nuevas: Sesion[] = [];

        for (let i = 0; i < this.sesiones.length; i++) {
            if (this.sesiones[i].id !== id) {
                nuevas.push(this.sesiones[i]);
            }
        }

        this.sesiones = nuevas;
    }

    contarPorServicio(servicio: string): number {
        let total = 0;
        for (let i = 0; i < this.sesiones.length; i++) {
            if (this.sesiones[i].servicio === servicio) {
                total++;
            }
        }
        return total;
    }
}