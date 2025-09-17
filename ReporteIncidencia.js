class ReporteIncidencia {
  constructor(vehiculo, incidencia, fecha_hora) {
    this.vehiculo = vehiculo;   // FK Vehiculo
    this.incidencia = incidencia; // FK Incidencia
    this.fecha_hora = fecha_hora;
  }
}
module.exports = ReporteIncidencia;