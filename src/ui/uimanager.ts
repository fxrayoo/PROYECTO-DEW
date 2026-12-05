//importamos las clases sesion, gestorregistros y chartmanager
import {
    Sesion 
} 

from "../modelos/sesion.js";

import {
    GestorRegistros
}

from "../servicios/gestorregistros.js";

import {
    ChartManager
}

from "../ui/chartmanager.js"

import {
    Sanitizer
}

from "../servicios/sanitizer.js"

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
    private buscador: HTMLInputElement;
    private contadorVisible: HTMLSpanElement;
    private grafica: ChartManager;
    private errorArtista: HTMLSpanElement;
    private errorServicio: HTMLSpanElement;
    private errorHoras: HTMLSpanElement;
    private errorFecha: HTMLSpanElement;
    private avisoInyeccion: HTMLDivElement;

    // El constructor coge los elementos del HTML, pone el contador a 0, crea el gestor y la grafica e inicia los eventos    
    constructor() {
        this.formSesion = document.getElementById("formSesion") as HTMLFormElement;
        this.artistaInput = document.getElementById("artista") as HTMLInputElement;
        this.servicioSelect = document.getElementById("servicio") as HTMLSelectElement;
        this.horasInput = document.getElementById("horas") as HTMLInputElement;
        this.fechaInput = document.getElementById("fecha") as HTMLInputElement;
        this.cuerpoTabla = document.getElementById("cuerpoTabla") as HTMLTableSectionElement;
        this.contador = 0;
        this.gestorRegistros = new GestorRegistros();
        this.buscador = document.getElementById("buscador") as HTMLInputElement;
        this.contadorVisible = document.getElementById("contador") as HTMLSpanElement;
        this.grafica = new ChartManager();
        this.errorArtista = document.getElementById("errorArtista") as HTMLSpanElement;
        this.errorServicio = document.getElementById("errorServicio") as HTMLSpanElement;
        this.errorHoras = document.getElementById("errorHoras") as HTMLSpanElement;
        this.errorFecha = document.getElementById("errorFecha") as HTMLSpanElement;
        this.avisoInyeccion = document.getElementById("avisoInyeccion") as HTMLDivElement;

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

        // Esto sirve para el evento buscador pueda filtrar
        this.buscador.addEventListener("input", function () {
            self.filtrarSesiones();
        });
        }

        // Explicamos como debe funcionar el evento submit
        private onsubmit(e: SubmitEvent): void {
            e.preventDefault();

            // Antes de validar comprueba si hay algún intento de inyección y manda un aviso
            const textoArtista = this.artistaInput.value;

            if (!Sanitizer.limpiarEntrada(textoArtista)) {
                this.avisoInyeccion.textContent = "Código detectado";
                return;
            }

            if (!Sanitizer.comprobarSQL(textoArtista)) {
                this.avisoInyeccion.textContent = "Inyeccion SQL detectado";
                return;
            }

            this.avisoInyeccion.textContent = "";
            /* Esto lo usamos para qie pueda comprobar y validar correctamente antes de hacer  nada y si da fallo hace el return.
            Usamos "textContent" en vez de alert.*/
            const okArtista: boolean = this.validarArtista();
            const okServicio: boolean = this.validarServicio();
            const okHoras: boolean = this.validarHoras();
            const okFecha: boolean = this.validarFecha();

            if (!okArtista || !okServicio || !okHoras || !okFecha) {
                return;
            }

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
            this.filtrarSesiones(); // Llamamos a filtrarSesiones para que se actualice el contador de sesiones visibles
            this.actualizarGrafica(); // Esto hace que se actualize la gráfica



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

                // Esto nos mostrará el estado actualizado
                celdaEstado.textContent  = sesion.estado;
            });

            // Agregamos este evento al eliminar para que borre la sesion de la tabla y del gestor de registros, usamos self para que se pueda usar this dentro del evento.
            const self = this;
            botonEliminar.addEventListener("click", function () {
                self.gestorRegistros.eliminar(sesion.id);
                fila.remove();
                self.filtrarSesiones();
                self.actualizarGrafica(); // se actualiza la grafica al borrar una sesión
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


        // Este método lo que hace es ocultar las filas que no coinciden con lo escrito y actualiza el contador
        private filtrarSesiones(): void {
            const escrito = this.buscador.value;
            const texto = escrito.toLowerCase();

            const filas = this.cuerpoTabla.querySelectorAll("tr");

            for (let i = 0; i < filas.length; i++) {
                const celda = filas[i].cells[0];
                const textoCelda = celda.textContent;
                const artista = textoCelda.toLowerCase();

                // miramos si el artista contiene lo que he escrito
                const coincide = artista.includes(texto);

                // si el buscador esta vacio o coincide enseño la fila, si no, se oculta
                if (texto === "" || coincide === true) {
                    filas[i].style.display = "";
                } else {
                    filas[i].style.display = "none";
                }
            }

            // contamos cuantas filas se ven
            let visibles = 0;
            for (let i = 0; i < filas.length; i++) {
                if (filas[i].style.display !== "none") {
                    visibles++;
                }
            }

            // pongamos el numero en el contador
            this.contadorVisible.textContent = String(visibles);
        }

        // Contamos cuantas sesiones hay de cada servicio con el gestor y se lo pasamos a la grafica para que se actualice
        private actualizarGrafica(): void {
            const grabacion = this.gestorRegistros.contarPorServicio("Grabación");
            const mezcla = this.gestorRegistros.contarPorServicio("Mezcla");
            const master = this.gestorRegistros.contarPorServicio("Máster");
            this.grafica.actualizar(grabacion, mezcla, master);
        }
        
        // En caso de que esté vacío o no cumple bien el campo de letras salta error
        private validarArtista(): boolean {
            const valor = this.artistaInput.value.trim();
            
            if  (valor === "") {
                this.errorArtista.textContent = "El artista es obligatorio";
                return false;
            }

            if (valor.length < 2 || valor.length > 40) {
                this.errorArtista.textContent = "El artista tiene que tener entre 2 y 40 letras";
                return false;
            }

            this.errorArtista.textContent = "";
            return true;
        }

        // Le pedimos que no deje vacío este campo
        private validarServicio(): boolean {
            if (this.servicioSelect.value === "") {
                this.errorServicio.textContent = "Elige un servicio";
                return false;
            }
            
            this.errorServicio.textContent = "";
            return true;
        }

        // Aquí exijimos las horas entre 1 y 12h
        private validarHoras(): boolean {
            if (this.horasInput.value === "") {
                this.errorHoras.textContent = "Las horas son obligatorias";
                return false;
            }

            const horas = parseFloat(this.horasInput.value);
            if (horas < 1 || horas > 12) {
                this.errorHoras.textContent = "Las horas tienen que estar entre 1 y 12";
                return false;
            }

            this.errorHoras.textContent = "";
            return true;
        }

        // Deberá el usuario poner una fecha
        private validarFecha(): boolean {
            if (this.fechaInput.value === "") {
                this.errorFecha.textContent = "Elija una fecha";
                return false;
            }

            this.errorFecha.textContent = "";
            return true;
        }
    }