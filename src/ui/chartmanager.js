// Exportamos la clase ChartManager y le damos el tipo
export class ChartManager {
    grafica;
    // Aquí podemos decirle como debe crear la gráfica
    constructor() {
        const lienzo = document.getElementById("grafica");
        this.grafica = new Chart(lienzo, {
            type: "bar",
            data: {
                labels: ["Grabación", "Mezcla", "Máster"],
                datasets: [{
                        label: "Número de sesiones",
                        data: [0, 0, 0],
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
    actualizar(grabacion, mezcla, master) {
        this.grafica.data.datasets[0].data = [grabacion, mezcla, master];
        this.grafica.update();
    }
}
