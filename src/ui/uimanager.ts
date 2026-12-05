//importamos las clases sesion y gestorregistros
import {
    Sesion 
} 

from "../modelos/sesion.js";

import {
    GestorRegistros
}

from "../servicios/gestorregistros.js";

// Esta clase va diciendo como tiene que funcionar la interfaz
export class UIManager {
    private formSesion: HTMLFormElement;
    private artistaInput: HTMLInputElement;
    private servicioSelect: HTMLSelectElement;
    private horasInput: HTMLInputElement;
    private fechaInput: HTMLInputElement;
    private cuerpoTabla: HTMLTableSectionElement;
    private contador: number;
    private gestorRegistros: GestorRegistros;

    // El constructor coge los elementos del HTML, pone el contador a 0, crea el gestor e inicia los eventos    
    constructor() {
        this.formSesion = document.getElementById("formSesion") as HTMLFormElement;
        this.artistaInput = document.getElementById("artista") as HTMLInputElement;
        this.servicioSelect = document.getElementById("servicio") as HTMLSelectElement;
        this.horasInput = document.getElementById("horas") as HTMLInputElement;
        this.fechaInput = document.getElementById("fecha") as HTMLInputElement;
        this.cuerpoTabla = document.getElementById("cuerpoTabla") as HTMLTableSectionElement;
        this.contador = 0;
        this.gestorRegistros = new GestorRegistros();

        // Iniciamos los eventos de la interfaz
        this.iniciarEventos();
    }

    // Definimos los eventos de la interfaz
    private iniciarEventos(): void {
        const self = this;

        //Primero decimos que el evento submit va a llammar a la funcion de onsubmit  y le pasamos el evento submit
        this.formSesion.addEventListener("submit", function (e: SubmitEvent) {
            self.onsubmit(e);
        });
        }

        // Explicamos como debe funcionar el evento submit
        private onsubmit(e: SubmitEvent): void {
            e.preventDefault();

            // Ponemos los valores de los inputs en las variables
            const artista = this.artistaInput.value;
            const servicio = this.servicioSelect.value;
            const horas = parseFloat(this.horasInput.value);
            const fecha = new Date(this.fechaInput.value);
            this.contador++;
            
            //creamos un objeto sesion con los valores de los inputs y lo agregamos a la tabla y al gestor de registros
            const sesion = new Sesion(this.contador, artista, servicio, horas, fecha, "pendiente");
            this.agregarSesion(sesion);
            this.gestorRegistros.agregar(sesion);

            // Reiniciamos el formulario para que los inputs queden vacios
            this.formSesion.reset();
        }


        // Esto es para agregar una sesion en la tabla, creamos una fila con los valores de la sesion
        private agregarSesion(sesion:Sesion): void {
            const fila = document.createElement("tr");
            fila.dataset.id = String(sesion.id);

            // Usamos createElement y textContent en vez de innerHTML para que si alguien escribe codigo en el formulario se vea como texto y no se ejecute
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

            // Creamos los botones de eliminar y cambiar estado
            const celdaAcciones = document.createElement("td");
            const botonEliminar = document.createElement("button");
            botonEliminar.textContent = "Eliminar";
            
            // Este boton cambia el estado de la sesion entre pendiente y completada
            const botonEstado = document.createElement("button");
            botonEstado.textContent = "Cambiar Estado";
            botonEstado.addEventListener("click", () => {
                if (sesion.estado === "pendiente") {
                    sesion.estado = "completada";
                } else {
                    sesion.estado = "pendiente";
                }
            });

            // Agregamos este evento al eliminar para que borre la sesion de la tabla y del gestor de registros, usamos self para que se pueda usar this dentro del evento.
            const self = this;
            botonEliminar.addEventListener("click", function () {
                self.gestorRegistros.eliminar(sesion.id);
                fila.remove();
            });
            
            // Agregamos las celdas a la fila y la fila al cuerpo de la tabla
            fila.appendChild(celdaArtista);
            fila.appendChild(celdaServicio);
            fila.appendChild(celdaHoras);
            fila.appendChild(celdaFecha);
            fila.appendChild(celdaEstado);
            fila.appendChild(celdaAcciones);
            celdaAcciones.appendChild(botonEliminar);
            celdaAcciones.appendChild(botonEstado);

            // Metemos la fila en el tbody para que se vea en la página
            this.cuerpoTabla.appendChild(fila);
        }
    }