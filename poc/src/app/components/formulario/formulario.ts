import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface DatosFormulario {
  nombre: string;
  email: string;
  mensaje: string;
}

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})

export class Formulario {
  readonly formularioEnviado = output<DatosFormulario>();

  nombre = '';
  email = '';
  mensaje = '';

  enviar(): void {
    const datos: DatosFormulario = {
      nombre: this.nombre,
      email: this.email,
      mensaje: this.mensaje,
    };

    this.formularioEnviado.emit(datos);
    this.limpiar();
  }

  private limpiar(): void {
    this.nombre = '';
    this.email = '';
    this.mensaje = '';
  }
  
}