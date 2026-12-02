
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-ingredientes',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './ingredientes.html',
  styleUrl: './ingredientes.css'
})
export class Ingredientes implements OnInit {

  ingredientes = signal<any[]>([]);

  nuevoIngrediente = {
    nombre: '',
    descripcion: '',
    precio: 0,
    unidad: '',
    activo: true
  };

  ingredienteSeleccionadoId: string | null = null;

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.obtenerIngredientes();
  }

  // CONSULTAR INGREDIENTES
  obtenerIngredientes() {
    this.api.obtenerIngredientes().subscribe({
      next: (respuesta: any) => {

        console.log('Respuesta del servidor:', respuesta);

        this.ingredientes.set(
          Array.isArray(respuesta) ? respuesta : []
        );

        console.log('Ingredientes obtenidos:', this.ingredientes());
      },
      error: (error) => {
        console.error('Error al obtener ingredientes:', error);
      }
    });
  }

  // REGISTRAR INGREDIENTE
  registrarIngrediente() {
    this.api.registrarIngrediente(this.nuevoIngrediente).subscribe({
      next: () => {
        alert('Ingrediente registrado correctamente.');

        this.cancelarEdicion();
        this.obtenerIngredientes();
      },
      error: (error) => {
        console.error('Error al registrar ingrediente:', error);
        alert('No fue posible registrar el ingrediente.');
      }
    });
  }

  // SELECCIONAR INGREDIENTE PARA EDITAR
  seleccionarIngrediente(ingrediente: any) {
    this.ingredienteSeleccionadoId = String(ingrediente._id);

    this.nuevoIngrediente = {
      nombre: ingrediente.nombre,
      descripcion: ingrediente.descripcion,
      precio: ingrediente.precio,
      unidad: ingrediente.unidad,
      activo: ingrediente.activo
    };
  }

  // ACTUALIZAR INGREDIENTE
  actualizarIngrediente() {
    if (!this.ingredienteSeleccionadoId) {
      return;
    }

    this.api.actualizarIngrediente(
      this.ingredienteSeleccionadoId,
      this.nuevoIngrediente
    ).subscribe({
      next: () => {
        alert('Ingrediente actualizado correctamente.');
        this.cancelarEdicion();
        this.obtenerIngredientes();
      },
      error: (error) => {
        console.error('Error al actualizar ingrediente:', error);
        alert('No fue posible actualizar el ingrediente.');
      }
    });
  }

  // CANCELAR EDICIÓN
  cancelarEdicion() {
    this.ingredienteSeleccionadoId = null;

    this.nuevoIngrediente = {
      nombre: '',
      descripcion: '',
      precio: 0,
      unidad: '',
      activo: true
    };
  }

  // DESACTIVAR INGREDIENTE
  eliminarIngrediente(id: string) {
    const confirmar = confirm(
      '¿Estás seguro de que deseas desactivar este ingrediente?'
    );

    if (!confirmar) {
      return;
    }

    this.api.eliminarIngrediente(id).subscribe({
      next: () => {
        alert('Ingrediente desactivado correctamente.');
        this.obtenerIngredientes();
      },
      error: (error) => {
        console.error('Error al desactivar ingrediente:', error);
        alert('No fue posible desactivar el ingrediente.');
      }
    });
  }

}
