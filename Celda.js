class Celda {
  constructor(id, tipo, estado) {
    this.id = id;       
    this.tipo = tipo;   
    this.estado = estado; 
  }

  
  mostrarInfo() {
    return `Celda [ID: ${this.id}] - Tipo: ${this.tipo}, Estado: ${this.estado}`;
  }

  
  cambiarEstado(nuevoEstado) {
    this.estado = nuevoEstado;
    return `La celda ${this.id} ahora está ${this.estado}`;
  }
}

module.exports = Celda;

const Celda = require("./Celda");

const celda1 = new Celda(1, "carro", "disponible");

console.log(celda1.mostrarInfo()); 

console.log(celda1.cambiarEstado("ocupada")); 

console.log(celda1.mostrarInfo()); 

