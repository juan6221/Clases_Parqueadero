class AccesoSalida {
  constructor(id, movimiento, tiempo_estadia, vehiculo) {
    this.id = id;
    this.movimiento = movimiento; 
    this.tiempo_estadia = tiempo_estadia;
    this.vehiculo = vehiculo; 
  }

  
  mostrarInfo() {
    return `Acceso/Salida [ID: ${this.id}] - Movimiento: ${this.movimiento}, Tiempo de estadía: ${this.tiempo_estadia}h, Vehículo: ${this.vehiculo.placa}`;
  }
}

module.exports = AccesoSalida;

const Vehiculo = require("./Vehiculo");
const AccesoSalida = require("./AccesoSalida");

const miVehiculo = new Vehiculo("ABC123", "Toyota", "Corolla");
const acceso1 = new AccesoSalida(1, "entrada", 2, miVehiculo);

console.log(acceso1.mostrarInfo());
