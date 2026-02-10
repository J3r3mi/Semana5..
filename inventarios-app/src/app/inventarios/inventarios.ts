import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-inventarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventarios.html',
  styleUrls: ['./inventarios.css']
})
export class InventariosComponent {

  productos: Producto[] = [
    { id: 1, nombre: 'Mouse', categoria: 'Periféricos', stock: 10, precio: 15 },
    { id: 2, nombre: 'Teclado', categoria: 'Periféricos', stock: 5, precio: 25 }
  ];

  nuevo: Producto = {
    id: 0,
    nombre: '',
    categoria: '',
    stock: 0,
    precio: 0
  };

  agregar() {
    const nuevoProducto = {
      ...this.nuevo,
      id: this.productos.length + 1
    };

    this.productos.push(nuevoProducto);

    // limpiar formulario
    this.nuevo = {
      id: 0,
      nombre: '',
      categoria: '',
      stock: 0,
      precio: 0
    };
  }

  eliminar(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}

