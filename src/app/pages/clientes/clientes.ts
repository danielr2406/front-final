
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-clientes',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class Clientes implements OnInit {

  clientes = signal<any[]>([]);

  nuevoCliente = {
    nombre: '',
    correo: '',
    telefono: '',
    direccion: '',
    activo: true
  };

  clienteSeleccionadoId: string | null = null;

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.obtenerClientes();
  }

  // CONSULTAR CLIENTES
  obtenerClientes(): void {
    this.api.obtenerClientes().subscribe({
      next: (respuesta: any) => {
        this.clientes.set(
          Array.isArray(respuesta) ? respuesta : respuesta.data || []
        );

        console.log('Clientes obtenidos:', this.clientes());
      },
      error: (error) => {
        console.error('Error al obtener clientes:', error);
      }
    });
  }

  // REGISTRAR CLIENTE
  registrarCliente(): void {

    if (
      !this.nuevoCliente.nombre.trim() ||
      !this.nuevoCliente.correo.trim() ||
      !this.nuevoCliente.telefono.trim() ||
      !this.nuevoCliente.direccion.trim()
    ) {
      alert('Debes completar todos los campos.');
      return;
    }

    const cliente = {
      nombre: this.nuevoCliente.nombre,
      correo: this.nuevoCliente.correo,
      telefono: this.nuevoCliente.telefono,
      direccion: this.nuevoCliente.direccion,
      activo: true
    };

    this.api.registrarCliente(cliente).subscribe({
      next: () => {
        alert('Cliente registrado correctamente.');
        this.cancelarEdicion();
        this.obtenerClientes();
      },
      error: (error) => {
        console.error('Error al registrar cliente:', error);
        alert('No fue posible registrar el cliente.');
      }
    });
  }

  // SELECCIONAR CLIENTE PARA EDITAR
  seleccionarCliente(cliente: any): void {

    this.clienteSeleccionadoId = String(cliente._id);

    this.nuevoCliente = {
      nombre: cliente.nombre,
      correo: cliente.correo,
      telefono: cliente.telefono,
      direccion: cliente.direccion,
      activo: cliente.activo
    };
  }

  // ACTUALIZAR CLIENTE
  actualizarCliente(): void {

    if (!this.clienteSeleccionadoId) {
      return;
    }

    if (
      !this.nuevoCliente.nombre.trim() ||
      !this.nuevoCliente.correo.trim() ||
      !this.nuevoCliente.telefono.trim() ||
      !this.nuevoCliente.direccion.trim()
    ) {
      alert('Debes completar todos los campos.');
      return;
    }

    this.api.actualizarCliente(
      this.clienteSeleccionadoId,
      this.nuevoCliente
    ).subscribe({
      next: () => {
        alert('Cliente actualizado correctamente.');
        this.cancelarEdicion();
        this.obtenerClientes();
      },
      error: (error) => {
        console.error('Error al actualizar cliente:', error);
        alert('No fue posible actualizar el cliente.');
      }
    });
  }

  // CANCELAR EDICIÓN
  cancelarEdicion(): void {

    this.clienteSeleccionadoId = null;

    this.nuevoCliente = {
      nombre: '',
      correo: '',
      telefono: '',
      direccion: '',
      activo: true
    };
  }

  // DESACTIVAR CLIENTE
  eliminarCliente(id: string): void {

    const confirmar = confirm(
      '¿Estás seguro de que deseas desactivar este cliente?'
    );

    if (!confirmar) {
      return;
    }

    this.api.eliminarCliente(id).subscribe({
      next: () => {
        alert('Cliente desactivado correctamente.');
        this.obtenerClientes();
      },
      error: (error) => {
        console.error('Error al desactivar cliente:', error);
        alert('No fue posible desactivar el cliente.');
      }
    });
  }

}
