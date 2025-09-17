class PerfilUsuario {
  constructor(id, perfil) {
    this.id = id;
    this.perfil = perfil;
  }

  mostrarInfo() {
    return `ID: ${this.id} - Perfil: ${this.perfil}`;
  }

  esAdmin() {
    return this.perfil.toLowerCase() === "administrador";
  }
}

export default PerfilUsuario;

import Usuario from "./Usuario.js";
import PerfilUsuario from "./PerfilUsuario.js";

const perfil_usuario1 = new PerfilUsuario(1, "administrador");
const perfil_usuario2 = new PerfilUsuario(2, "operador");
const perfil_usuario3 = new PerfilUsuario(3, "visitante");

console.log(perfil_usuario1.mostrarInfo()); 

console.log(perfil_usuario1.esAdmin()); 
