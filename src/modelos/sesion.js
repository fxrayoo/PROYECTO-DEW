export class Sesion {
    id;
    _artista;
    _servicio;
    _horas;
    _fecha;
    estado;
    constructor(id, artista, servicio, horas, fecha, estado) {
        this.id = id;
        this._artista = artista;
        this._servicio = servicio;
        this._horas = horas;
        this._fecha = fecha;
        this.estado = "pendiente";
    }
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
    set horas(value) {
        if (value < 0) {
            throw new Error("Las horas no pueden ser negativas.");
        }
    }
}
