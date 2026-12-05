// Exportamos la clase "GestorRegistros" que guarda en unn array todas las sesiones que se van cerrando
export class GestorRegistros {
    sesiones;
    constructor() {
        this.sesiones = [];
    }
    // Añadimos una nueva sesión en el array
    agregar(sesion) {
        this.sesiones.push(sesion);
    }
    // Creamos un array nuevo con todas las sesiones menos la del id que se borra y reemplazamos el viejo
    eliminar(id) {
        const nuevas = [];
        for (let i = 0; i < this.sesiones.length; i++) {
            if (this.sesiones[i].id !== id) {
                nuevas.push(this.sesiones[i]);
            }
        }
        this.sesiones = nuevas;
    }
    // Hacemos que cuente cuantas sesiones hay de ese servicio. Esto nos ayuda a la gráfica.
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
