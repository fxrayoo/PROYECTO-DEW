import { Sesion } from "../modelos/sesion.js";
export class UIManager {
    formSesion;
    artistaInput;
    servicioSelect;
    horasInput;
    fechaInput;
    cuerpoTabla;
    contador;
    constructor() {
        this.formSesion = document.getElementById("formSesion");
        this.artistaInput = document.getElementById("artista");
        this.servicioSelect = document.getElementById("servicio");
        this.horasInput = document.getElementById("horas");
        this.fechaInput = document.getElementById("fecha");
        this.cuerpoTabla = document.getElementById("cuerpoTabla");
        this.contador = 0;
        this.iniciarEventos();
    }
    iniciarEventos() {
        const self = this;
        this.formSesion.addEventListener("submit", function (e) {
            self.onsubmit(e);
        });
    }
    onsubmit(e) {
        e.preventDefault();
        const artista = this.artistaInput.value;
        const servicio = this.servicioSelect.value;
        const horas = parseFloat(this.horasInput.value);
        const fecha = new Date(this.fechaInput.value);
        this.contador++;
        const sesion = new Sesion(this.contador, artista, servicio, horas, fecha, "pendiente");
        this.formSesion.reset();
    }
}
