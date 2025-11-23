import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type OpcionEntrega = 'mesa' | 'mostrador';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],   // 👈 AQUI VA FormsModule
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {
  opcion: OpcionEntrega | null = null;
  numeroMesa = '';
  notas = '';
  pedidoConfirmado = false;
  mostrarErrorMesa = false;

  seleccionar(opcion: OpcionEntrega): void {
    this.opcion = opcion;
    this.mostrarErrorMesa = false;
  }

  confirmarPedido(): void {
    if (this.opcion === 'mesa' && !this.numeroMesa.trim()) {
      this.mostrarErrorMesa = true;
      this.pedidoConfirmado = false;
      return;
    }

    if (!this.opcion) {
      this.pedidoConfirmado = false;
      return;
    }

    this.pedidoConfirmado = true;
  }
}
