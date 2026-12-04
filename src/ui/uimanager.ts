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
            this.agregarSesion(sesion);

            this.formSesion.reset();
        }

    
        private agregarSesion(sesion:Sesion): void {
            const fila = document.createElement("tr");
            fila.dataset.id = String(sesion.id);

            const celdaArtista = document.createElement("td");
            celdaArtista.textContent = sesion.artista;

            const celdaServicio = document.createElement("td");
            celdaServicio.textContent = sesion.servicio;

            const celdaHoras = document.createElement("td");
            celdaHoras.textContent = String(sesion.horas);

            const celdaFecha = document.createElement("td");
            celdaFecha.textContent = sesion.fecha.toLocaleDateString();

            const celdaEstado = document.createElement("td");
            celdaEstado.textContent = sesion.estado;

            fila.appendChild(celdaArtista);
            fila.appendChild(celdaServicio);
            fila.appendChild(celdaHoras);
            fila.appendChild(celdaFecha);
            fila.appendChild(celdaEstado);

            this.cuerpoTabla.appendChild(fila);
        }
    }