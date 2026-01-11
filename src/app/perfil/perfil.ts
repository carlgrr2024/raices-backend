import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss'
})
export class PerfilComponent {

  constructor(private http: HttpClient) {}

  // Estado de la pestaña activa
  tabActiva = 'informacion';

  // Datos del usuario (expandidos)
  // 🔥 Agregué el ID porque lo necesitabas para validar el CURP
  usuario = {
    id: 1,
    nombre: 'Juan Pérez Rodríguez',
    email: '',
    telefono: '',
    curp: 'PERJ800101HDFRNN09',
    fechaNacimiento: '',
    fechaRegistro: '2024-01-15'
  };

  // Direcciones del usuario
  direcciones = [
    {
      nombre: 'Casa',
      principal: true,
      calle: 'Av. Reforma 123',
      colonia: 'Cuauhtémoc',
      ciudad: 'Ciudad de México',
      estado: 'CDMX',
      codigoPostal: '06500',
      entreCalles: 'Insurgentes y Hamburgo',
      instrucciones: 'Timbre blanco, departamento 5B'
    },
    {
      nombre: 'Oficina',
      principal: false,
      calle: 'Paseo de la Reforma 250',
      colonia: 'Juárez',
      ciudad: 'Ciudad de México',
      estado: 'CDMX',
      codigoPostal: '06600',
      entreCalles: 'Río Tiber y Río Misisipi',
      instrucciones: 'Recepción, piso 8'
    }
  ];

  // Configuraciones de privacidad
  verificacionDosPasos = false;
  notificacionesEmail = true;

  // Estado de edición
  editando = false;
  usuarioEditado = { ...this.usuario };

  // 🟦 Cambiar pestaña
  cambiarTab(tab: string) {
    this.tabActiva = tab;
    this.editando = false; 
  }

  // 🟦 Alternar modo edición
  toggleEdicion() {
    if (this.editando) {
      this.usuarioEditado = { ...this.usuario };
    }
    this.editando = !this.editando;
  }

  // 🟦 Guardar cambios
  guardarCambios() {
    const payload: any = {
      nombre: this.usuarioEditado.nombre,
      email: this.usuarioEditado.email,
      telefono: this.usuarioEditado.telefono,
      fechaNacimiento: this.usuarioEditado.fechaNacimiento
    };

    this.http.patch(`http://localhost:3000/users/${this.usuario.id}`, payload)
      .subscribe(
        (res: any) => {
          this.usuario = { ...this.usuarioEditado };
          this.editando = false;
          alert('Información actualizada correctamente');
        },
        err => {
          console.error('Error actualizando perfil:', err);
          alert('No se pudo guardar. Intenta de nuevo.');
        }
      );
  }

  // 🟦 Gestión de direcciones
  agregarDireccion() {
    alert('Funcionalidad para agregar dirección - Próximamente');
  }

  editarDireccion(index: number) {
    alert(`Editando dirección: ${this.direcciones[index].nombre}`);
  }

  eliminarDireccion(index: number) {
    if (confirm(`¿Estás seguro de eliminar la dirección "${this.direcciones[index].nombre}"?`)) {
      this.direcciones.splice(index, 1);
    }
  }

  establecerPrincipal(index: number) {
    this.direcciones.forEach(dir => dir.principal = false);
    this.direcciones[index].principal = true;
    alert('Dirección principal actualizada');
  }

  // 🟦 Gestión de privacidad
  cambiarContrasena() {
    alert('Funcionalidad para cambiar contraseña - Próximamente');
  }

  eliminarCuenta() {
    if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {
      alert('Cuenta eliminada - Redirigiendo al inicio');
    }
  }

  // 🟦 Cerrar sesión
  cerrarSesion() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      alert('Sesión cerrada - Redirigiendo al inicio');
    }
  }

  // 🟦 VALIDAR CURP CONTRA LA BD EN VPN
  validarCURP() {

    this.http.post('http://localhost:3000/curp/validate', {
      curp: this.usuario.curp,
      userId: this.usuario.id
    })
    .subscribe(
      (res: any) => {

        if (res.valid) {
          alert("CURP válida. Descuento aplicado: " + res.descuento + "%");
        } else {
          alert("La CURP no está registrada.");
        }

      },
      error => {
        console.error("Error al validar CURP:", error);
        alert("No se pudo validar la CURP. Verifique la conexión.");
      }
    );

  }

}
