// Exportamos la clase "Sesion"
export class Sesion {
    // Esto es porque no podemos cambiar la id una vez creada la sesión y que el número lo pone el contador de "UIManager"
    id;
    // La ponemos privada para que no se pueda cambiar desde fuera
    _artista;
    _servicio;
    _horas;
    _fecha;
    estado;
    // Guardamos los datos que llegan al formulario y el estado lo ponemos para que siempre empiece con "pendiente"
    constructor(id, artista, servicio, horas, fecha, estado) {
        this.id = id;
        this._artista = artista;
        this._servicio = servicio;
        this._horas = horas;
        this._fecha = fecha;
        this.estado = "pendiente";
    }
    // Con esto leemos los datos privados y sin cambiarlos
    get artista() {
        return this._artista;
    }
    get servicio() {
        return this._servicio;
    }
    get horas() {
        return this._horas;
    }
    get fecha() {
        return this._fecha;
    }
    // Esto sirve para poner las horas entre 1 y 12
    set horas(value) {
        if (value < 1 || value > 12) {
            throw new Error("Las horas tienen que estar entre 1 y 12.");
        }
        this._horas = value;
    }
}
