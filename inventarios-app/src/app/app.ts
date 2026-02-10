import { Component, signal } from '@angular/core';
import { InventariosComponent } from './inventarios/inventarios';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InventariosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
