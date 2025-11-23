import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent {
  mensajeEnviado = false;

  // 👇 Solo declaramos la propiedad, sin usar todavía this.fb
  contactoForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    // 👇 Aquí ya sí usamos fb porque el constructor se está ejecutando
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      tipo: ['cafeteria', Validators.required],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.contactoForm.invalid) {
      this.mensajeEnviado = false;
      this.contactoForm.markAllAsTouched();
      return;
    }

    this.mensajeEnviado = true;

    this.contactoForm.reset({
      tipo: 'cafeteria'
    });
  }

  campoInvalido(campo: string): boolean {
    const control = this.contactoForm.get(campo);
    return !!control && control.invalid && control.touched;
  }
}
