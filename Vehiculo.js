class Vehiculo {
  constructor(id, placa, color, modelo, marca, tipo, usuario) {
    this.id = id;
    this.placa = placa;
    this.color = color;
    this.modelo = modelo;
    this.marca = marca;
    this.tipo = tipo;
    this.usuario = usuario; // FK Usuario
  }
}
module.exports = Vehiculo;