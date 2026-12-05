export class GestorRegistros {
    sesiones;
    constructor() {
        this.sesiones = [];
    }
    agregar(sesion) {
        this.sesiones.push(sesion);
    }
    eliminar(id) {
        const nuevas = [];
        for (let i = 0; i < this.sesiones.length; i++) {
            if (this.sesiones[i].id !== id) {
                nuevas.push(this.sesiones[i]);
            }
        }
        this.sesiones = nuevas;
    }
    contarPorServicio(servicio) {
        let total = 0;
        for (let i = 0; i < this.sesiones.length; i++) {
            if (this.sesiones[i].servicio === servicio) {
                total++;
            }
        }
        return total;
    }
}
