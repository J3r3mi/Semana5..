import { Injectable } from '@angular/core';
import { Producto } from '../producto';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {

  private productos: Producto[] = [
    { id: 1, nombre: 'Mouse', categoria: 'Periféricos', stock: 10, precio: 15 },
    { id: 2, nombre: 'Teclado', categoria: 'Periféricos', stock: 5, precio: 25 }
  ];

  getProductos() {
    return this.productos;
  }

  addProducto(producto: Producto) {
    this.productos.push(producto);
  }

  deleteProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}