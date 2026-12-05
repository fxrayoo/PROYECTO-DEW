// Importamos laclase Chart para que ts sepa los tipos. Este, viene del CDN que está en el index.html
import type {
    Chart as TipoChart
}

from "chart.js"

declare const Chart: typeof TipoChart;

// Exportamos la clase ChartManager y le damos el tipo
export class ChartManager {
    private grafica: TipoChart;

    // Aquí podemos decirle como debe crear la gráfica
    constructor() {
        const lienzo = document.getElementById("grafica") as HTMLCanvasElement;

        this.grafica = new Chart(lienzo, {
            type: "bar",
            data: {
                labels: ["Grabación", "Mezcla", "Máster"],
                datasets: [{
                    label: "Número de sesiones",
                    data: [0,0,0],
                    backgroundColor: "rgba(179, 0, 0, 0.6)"
                }]
            },

            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Esto recibe  cuántas sesiones hay de cada servicio y cambia los números para actualizar la gráfica
    actualizar(grabacion: number, mezcla: number, master: number): void {
        this.grafica.data.datasets[0].data = [grabacion, mezcla, master];
        this.grafica.update();
    }
}