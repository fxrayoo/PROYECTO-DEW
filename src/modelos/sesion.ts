export class Sesion {
    readonly id: number;
    private _artista: string;
    private _servicio: string;
    private _horas: number;
    private _fecha: Date;
    public estado: string;

    constructor(id: number, artista: string, servicio: string, horas: number, fecha: Date, estado: string) {
        this.id = id;
        this._artista = artista;
        this._servicio = servicio;
        this._horas = horas;
        this._fecha = fecha;
        this.estado = "pendiente";
    }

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

    set horas(value: number) {
        if (value < 0) {
            throw new Error("Las horas no pueden ser negativas.");
        }
    }
}