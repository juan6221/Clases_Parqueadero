export default class PerfilUsuario {
  constructor(id, perfil) {
    this.id = id;
    this.perfil = perfil;
  }

  mostrarInfo() {
    return `ID: ${this.id} - Perfil: ${this.perfil}`;
  }

  actualizarPerfil(nuevoPerfil) {
    this.perfil = nuevoPerfil;
    return `El perfil con ID ${this.id} ahora es: ${this.perfil}`;
  }

  esAdmin() {
    return this.perfil.toLowerCase() === "administrador";
  }
}   

module.exports = PerfilUsuario;
