// Exportamos la clase "Sesion"
export class Sesion {
    // Esto es porque no podemos cambiar la id una vez creada la sesión y que el número lo pone el contador de "UIManager"
    readonly id: number;
    // La ponemos privada para que no se pueda cambiar desde fuera
    private _artista: string;
    private _servicio: string;
    private _horas: number;
    private _fecha: Date;
    public estado: string;

    // Guardamos los datos que llegan al formulario y el estado lo ponemos para que siempre empiece con "pendiente"
    constructor(id: number, artista: string, servicio: string, horas: number, fecha: Date, estado: string) {
        this.id = id;
        this._artista = artista;
        this._servicio = servicio;
        this._horas = horas;
        this._fecha = fecha;
        this.estado = "pendiente";
    }

    // Con esto leemos los datos privados y sin cambiarlos
    get artista(): string {
        return this._artista;
    }

    get servicio(): string {
        return this._servicio;
    }

    get horas(): number {
        return this._horas;
    }

    get fecha(): Date {
        return this._fecha;
    }

    // Esto sirve para poner las horas entre 1 y 12
    set horas(value: number) {
        if (value < 1 || value > 12) {
            throw new Error("Las horas tienen que estar entre 1 y 12.");
        }
        this._horas = value;
    }
}