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
        this.agregarSesion(sesion);
        this.formSesion.reset();
    }
    agregarSesion(sesion) {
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
