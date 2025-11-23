import { Injectable } from '@angular/core';

export interface ProductoCafeteria {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
  precio: number;
  categoria: 'cafe' | 'bebida' | 'snack' | 'postre';
}

@Injectable({
  providedIn: 'root'
})
export class CafeteriaService {
  private productos: ProductoCafeteria[] = [
    {
      id: 1,
      nombre: 'Café solo',
      descripcion: 'Espresso corto perfecto para un descanso rápido entre clases.',
      imagen: 'assets/cafeteria/cafe-solo.jpg',
      precio: 1.20,
      categoria: 'cafe'
    },
    {
      id: 2,
      nombre: 'Capuccino',
      descripcion: 'Café con leche espumada y un toque de cacao.',
      imagen: 'assets/cafeteria/capuccino.jpg',
      precio: 1.80,
      categoria: 'cafe'
    },
    {
      id: 3,
      nombre: 'Té frío de frutos rojos',
      descripcion: 'Infusión fría, ligera y refrescante.',
      imagen: 'assets/cafeteria/te-frio-frutos-rojos.jpg',
      precio: 2.10,
      categoria: 'bebida'
    },
    {
      id: 4,
      nombre: 'Cookie de chocolate',
      descripcion: 'Galleta casera con trozos de chocolate.',
      imagen: 'assets/cafeteria/cookie-chocolate.jpg',
      precio: 1.50,
      categoria: 'snack'
    },
    {
      id: 5,
      nombre: 'Tarta de queso',
      descripcion: 'Porción de cheesecake cremosa para acompañar tu lectura.',
      imagen: 'assets/cafeteria/tarta-queso.jpg',
      precio: 3.20,
      categoria: 'postre'
    }
  ];

  getProductos(): ProductoCafeteria[] {
    return this.productos;
  }
}
