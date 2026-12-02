
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-platos',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './platos.html',
  styleUrl: './platos.css'
})
export class Platos implements OnInit {

  platos = signal<any[]>([]);
  categorias = signal<any[]>([]);

  nuevoPlato = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: '',
    activo: true
  };

  platoSeleccionadoId: string | null = null;

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.obtenerPlatos();
    this.obtenerCategorias();
  }

  // CONSULTAR PLATOS
  obtenerPlatos(): void {
    this.api.obtenerPlatos().subscribe({
      next: (respuesta: any) => {
        this.platos.set(
          Array.isArray(respuesta) ? respuesta : []
        );

        console.log('Platos obtenidos:', this.platos());
      },
      error: (error) => {
        console.error('Error al obtener platos:', error);
      }
    });
  }

  // CONSULTAR CATEGORIAS ACTIVAS
  obtenerCategorias(): void {
    this.api.obtenerCategorias().subscribe({
      next: (respuesta: any) => {

        const listaCategorias = respuesta.data || [];

        this.categorias.set(
          listaCategorias.filter((categoria: any) => categoria.activo === true)
        );

        console.log('Categorías activas:', this.categorias());
      },
      error: (error) => {
        console.error('Error al obtener categorías:', error);
      }
    });
  }

  // REGISTRAR PLATO
  registrarPlato(): void {

    if (
      !this.nuevoPlato.nombre.trim() ||
      !this.nuevoPlato.descripcion.trim() ||
      !this.nuevoPlato.categoria ||
      this.nuevoPlato.precio <= 0
    ) {
      alert('Debes completar todos los campos correctamente.');
      return;
    }

    this.api.registrarPlato(this.nuevoPlato).subscribe({
      next: () => {
        alert('Plato registrado correctamente.');

        this.cancelarEdicion();
        this.obtenerPlatos();
      },
      error: (error) => {
        console.error('Error al registrar plato:', error);
        alert('No fue posible registrar el plato.');
      }
    });
  }

  // SELECCIONAR PLATO PARA EDITAR
  seleccionarPlato(plato: any): void {

    this.platoSeleccionadoId = String(plato._id);

    this.nuevoPlato = {
      nombre: plato.nombre,
      descripcion: plato.descripcion,
      precio: plato.precio,
      categoria: plato.categoria,
      activo: plato.activo
    };

  }

  // ACTUALIZAR PLATO
  actualizarPlato(): void {

    if (!this.platoSeleccionadoId) {
      return;
    }

    if (
      !this.nuevoPlato.nombre.trim() ||
      !this.nuevoPlato.descripcion.trim() ||
      !this.nuevoPlato.categoria ||
      this.nuevoPlato.precio <= 0
    ) {
      alert('Debes completar todos los campos correctamente.');
      return;
    }

    this.api.actualizarPlato(
      this.platoSeleccionadoId,
      this.nuevoPlato
    ).subscribe({
      next: () => {
        alert('Plato actualizado correctamente.');

        this.cancelarEdicion();
        this.obtenerPlatos();
      },
      error: (error) => {
        console.error('Error al actualizar plato:', error);
        alert('No fue posible actualizar el plato.');
      }
    });

  }

  // CANCELAR EDICION
  cancelarEdicion(): void {

    this.platoSeleccionadoId = null;

    this.nuevoPlato = {
      nombre: '',
      descripcion: '',
      precio: 0,
      categoria: '',
      activo: true
    };

  }

  // DESACTIVAR PLATO
  eliminarPlato(id: string): void {

    const confirmar = confirm(
      '¿Estás seguro de que deseas desactivar este plato?'
    );

    if (!confirmar) {
      return;
    }

    this.api.eliminarPlato(id).subscribe({
      next: () => {
        alert('Plato desactivado correctamente.');
        this.obtenerPlatos();
      },
      error: (error) => {
        console.error('Error al desactivar plato:', error);
        alert('No fue posible desactivar el plato.');
      }
    });

  }

}

