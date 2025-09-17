class HistorialParqueo {
  constructor(celda, vehiculo, fecha_hora) {
    this.celda = celda;        
    this.vehiculo = vehiculo; 
    this.fecha_hora = fecha_hora;
  }

  mostrarInfo() {
    return `Vehículo ${this.vehiculo} estacionado en celda ${this.celda} el ${this.fecha_hora}`;
  }

  calcularHoras() {
    const ahora = new Date();
    const inicio = new Date(this.fecha_hora);
    const diffMs = ahora - inicio; 
    const horas = Math.floor(diffMs / (1000 * 60 * 60));
    return `Han pasado ${horas} horas desde el ingreso.`;
  }
}

module.exports = HistorialParqueo;

const HistorialParqueo = require("./HistorialParqueo");

const registro1 = new HistorialParqueo(5, "ABC-123", "2025-08-25T10:00:00");

console.log(registro1.mostrarInfo());

console.log(registro1.calcularHoras());

