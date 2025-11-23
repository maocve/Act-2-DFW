import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing';
import { BusquedaComponent } from './pages/busqueda/busqueda';
import { CarritoComponent } from './pages/carrito/carrito';
import { CafeteriaComponent } from './pages/cafeteria/cafeteria';
import { CheckoutComponent } from './pages/checkout/checkout';
import { ContactoComponent } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'busqueda', component: BusquedaComponent },
  { path: 'carrito', component: CarritoComponent },

  // Nuevas páginas para la actividad
  { path: 'cafeteria', component: CafeteriaComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'contacto', component: ContactoComponent },

  { path: '**', redirectTo: '' }
];
