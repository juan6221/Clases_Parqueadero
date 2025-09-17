Este proyecto contiene las clases que representan el modelo de negocio del sistema de parqueaderos del SENA,
basado en el modelo relacional proporcionado.

Cada clase corresponde a una entidad en la base de datos.


### 1. Usuario.js
Representa a un usuario del sistema (persona que utiliza el parqueadero).  
**Atributos principales:**
- id_usuario
- tipo_documento
- numero_documento
- nombres y apellidos
- direccion, telefono, correo
- estado (activo/inactivo)
- perfil (relación con `PerfilUsuario`)

---

### 2. PerfilUsuario.js
Define el rol o perfil del usuario dentro del sistema.  
**Atributos:**
- id
- perfil (ejemplo: administrador, vigilante, aprendiz)

---

### 3. Vehiculo.js
Representa los vehículos registrados en el sistema.  
**Atributos:**
- id
- placa
- color, modelo, marca, tipo
- Relación con `Usuario` (propietario)

---

### 4. Celda.js
Representa los espacios físicos del parqueadero.  
**Atributos:**
- id
- tipo (carro, moto, bicicleta)
- estado (ocupada, disponible)

---

### 5. HistorialParqueo.js
Registra los movimientos de parqueo en las celdas.  
**Atributos:**
- id
- celda_id
- vehiculo_id
- fecha_hora

---

### 6. Incidencia.js
Define los tipos de incidencias posibles en el parqueadero.  
**Atributos:**
- id
- nombre (ejemplo: daño, accidente, infracción)

---

### 7. ReporteIncidencia.js
Guarda los reportes realizados sobre incidencias.  
**Atributos:**
- id
- vehiculo_id
- incidencia_id
- fecha_hora

---

### 8. AccesoSalida.js
Controla los accesos y salidas de los vehículos.  
**Atributos:**
- id
- movimiento (entrada/salida)
- tiempo_estadia
- vehiculo_id

---

### 9. PicoPlaca.js
Representa las restricciones de movilidad según placa.  
**Atributos:**
- id
- tipo_vehiculo
- numero
- días restringidos

---

## 🚀 Uso básico

Ejemplo de cómo importar y usar una clase en Node.js:

```js
import Usuario from "./Usuario.js";
import Vehiculo from "./Vehiculo.js";

const usuario = new Usuario(1, "CC", "123456789", "Juan", "Pérez", "juan@correo.com");
const vehiculo = new Vehiculo(1, "ABC123", "Rojo", "2020", "Mazda", "Carro", usuario);

console.log(usuario);
console.log(vehiculo);
```

---

## 📌 Notas
- Todas las clases están escritas en **JavaScript moderno (ES6)**.
- Puedes usarlas en proyectos Node.js con `import`/`export`.
- La relación entre clases es representada mediante **referencias a objetos**.

