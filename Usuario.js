class Usuario {
  constructor(id_usuario, tipo_documento, numero_documento, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, direccion_correo, numero_celular, foto_perfil, estado, clave, perfil_usuario) {
    this.id_usuario = id_usuario;
    this.tipo_documento = tipo_documento;
    this.numero_documento = numero_documento;
    this.primer_nombre = primer_nombre;
    this.segundo_nombre = segundo_nombre;
    this.primer_apellido = primer_apellido;
    this.segundo_apellido = segundo_apellido;
    this.direccion_correo = direccion_correo;
    this.numero_celular = numero_celular;
    this.foto_perfil = foto_perfil;
    this.estado = estado;
    this.clave = clave;
    this.perfil_usuario = perfil_usuario; // FK PerfilUsuario
  }
}
module.exports = Usuario;