
import { Component, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias implements OnInit {

  categorias = signal<any[]>([]);
  categoriaEditando = signal<string | null>(null);

  nombreNuevo = '';
  descripcionNueva = '';

  nombreEditar = '';
  descripcionEditar = '';

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.obtenerCategorias();
  }

  obtenerCategorias(): void {
    this.api.obtenerCategorias().subscribe({
      next: (respuesta: any) => {
        this.categorias.set(respuesta.data);
        console.log('Categorías obtenidas:', this.categorias());
      },
      error: (error) => {
        console.error('Error al obtener categorías:', error);
      }
    });
  }

  registrarCategoria(nombre: string, descripcion: string): void {
    if (!nombre.trim() || !descripcion.trim()) {
      alert('Debes completar todos los campos');
      return;
    }

    const categoria = {
      name: nombre,
      description: descripcion
    };

    this.api.registrarCategoria(categoria).subscribe({
      next: () => {
        alert('Categoría registrada correctamente');
        this.nombreNuevo = '';
        this.descripcionNueva = '';
        this.obtenerCategorias();
      },
      error: (error) => {
        console.error('Error al registrar categoría:', error);
        alert('No se pudo registrar la categoría');
      }
    });
  }

  seleccionarCategoria(categoria: any): void {
    this.categoriaEditando.set(categoria._id);
    this.nombreEditar = categoria.name;
    this.descripcionEditar = categoria.description;
  }

  actualizarCategoria(): void {
    const id = this.categoriaEditando();

    if (!id) return;

    if (!this.nombreEditar.trim() || !this.descripcionEditar.trim()) {
      alert('Debes completar todos los campos');
      return;
    }

    const categoria = {
      name: this.nombreEditar,
      description: this.descripcionEditar
    };

    this.api.actualizarCategoria(id, categoria).subscribe({
      next: () => {
        alert('Categoría actualizada correctamente');
        this.cancelarEdicion();
        this.obtenerCategorias();
      },
      error: (error) => {
        console.error('Error al actualizar categoría:', error);
        alert('No se pudo actualizar la categoría');
      }
    });
  }

  cancelarEdicion(): void {
    this.categoriaEditando.set(null);
    this.nombreEditar = '';
    this.descripcionEditar = '';
  }

  eliminarCategoria(id: string): void {
    const confirmar = confirm(
      '¿Estás seguro de que deseas desactivar esta categoría?'
    );

    if (!confirmar) return;

    this.api.eliminarCategoria(id).subscribe({
      next: () => {
        alert('Categoría desactivada correctamente');
        this.obtenerCategorias();
      },
      error: (error) => {
        console.error('Error al eliminar categoría:', error);
        alert('No se pudo desactivar la categoría');
      }
    });
  }
}
