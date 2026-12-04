import {
    Sesion 
} 

from "../modelos/sesion.js";

export class UIManager {
    private formSesion: HTMLFormElement;
    private artistaInput: HTMLInputElement;
    private servicioSelect: HTMLSelectElement;
    private horasInput: HTMLInputElement;
    private fechaInput: HTMLInputElement;
    private cuerpoTabla: HTMLTableSectionElement;
    private contador: number;

    constructor() {
        this.formSesion = document.getElementById("formSesion") as HTMLFormElement;
        this.artistaInput = document.getElementById("artista") as HTMLInputElement;
        this.servicioSelect = document.getElementById("servicio") as HTMLSelectElement;
        this.horasInput = document.getElementById("horas") as HTMLInputElement;
        this.fechaInput = document.getElementById("fecha") as HTMLInputElement;
        this.cuerpoTabla = document.getElementById("cuerpoTabla") as HTMLTableSectionElement;
        this.contador = 0;

        this.iniciarEventos();
    }

    private iniciarEventos(): void {
        const self = this;

        this.formSesion.addEventListener("submit", function (e: SubmitEvent) {
            self.onsubmit(e);
        });
        }
        private onsubmit(e: SubmitEvent): void {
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