
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {

  private apiUrl = 'https://todo-api-restaurante.onrender.com/api/v1';

  constructor(private http: HttpClient) {}

  // MÉTODOS PARA CATEGORÍAS

  obtenerCategorias() {
    return this.http.get(`${this.apiUrl}/categoria`);
  }

  registrarCategoria(categoria: any) {
    return this.http.post(`${this.apiUrl}/categoria`, categoria);
  }

  actualizarCategoria(id: string, categoria: any) {
    return this.http.put(`${this.apiUrl}/categoria/${id}`, categoria);
  }

  eliminarCategoria(id: string) {
    return this.http.delete(`${this.apiUrl}/categoria/${id}`);
  }

  // MÉTODOS PARA INGREDIENTES

  obtenerIngredientes() {
    return this.http.get(`${this.apiUrl}/ingrediente`);
  }

  registrarIngrediente(ingrediente: any) {
    return this.http.post(`${this.apiUrl}/ingrediente`, ingrediente);
  }

  actualizarIngrediente(id: string, ingrediente: any) {
    return this.http.put(`${this.apiUrl}/ingrediente/${id}`, ingrediente);
  }

  eliminarIngrediente(id: string) {
    return this.http.delete(`${this.apiUrl}/ingrediente/${id}`);
  }

  // MÉTODOS PARA PLATOS

  obtenerPlatos() {
    return this.http.get(`${this.apiUrl}/plato`);
  }

  registrarPlato(plato: any) {
    return this.http.post(`${this.apiUrl}/plato`, plato);
  }

  actualizarPlato(id: string, plato: any) {
    return this.http.put(`${this.apiUrl}/plato/${id}`, plato);
  }

  eliminarPlato(id: string) {
    return this.http.delete(`${this.apiUrl}/plato/${id}`);
  }

  // MÉTODOS PARA CLIENTES

  obtenerClientes() {
    return this.http.get(`${this.apiUrl}/cliente`);
  }

  registrarCliente(cliente: any) {
    return this.http.post(`${this.apiUrl}/cliente`, cliente);
  }

  actualizarCliente(id: string, cliente: any) {
    return this.http.put(`${this.apiUrl}/cliente/${id}`, cliente);
  }

  eliminarCliente(id: string) {
    return this.http.delete(`${this.apiUrl}/cliente/${id}`);
  }

}
