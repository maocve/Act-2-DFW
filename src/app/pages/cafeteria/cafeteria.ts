import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CafeteriaService, ProductoCafeteria } from '../../services/cafeteria.service';

@Component({
  selector: 'app-cafeteria',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cafeteria.html',
  styleUrl: './cafeteria.css'
})
export class CafeteriaComponent {
  productos: ProductoCafeteria[] = [];
  total = 0;
  totalItems = 0;

  constructor(private cafeteriaService: CafeteriaService) {
    this.productos = this.cafeteriaService.getProductos();
  }

  agregar(producto: ProductoCafeteria): void {
    this.total += producto.precio;
    this.totalItems++;
  }
}
