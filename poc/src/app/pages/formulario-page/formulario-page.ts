import { Component, signal } from '@angular/core';
import { Aviso } from '../../components/aviso/aviso';
import {
  DatosFormulario,
  Formulario,
} from '../../components/formulario/formulario';

@Component({
  selector: 'app-formulario-page',
  imports: [Formulario, Aviso],
  templateUrl: './formulario-page.html',
  styleUrl: './formulario-page.css',
})
export class FormularioPage {
  readonly datosRecibidos = signal<DatosFormulario | null>(null);

  recibirFormulario(datos: DatosFormulario): void {
    this.datosRecibidos.set(datos);
  }
}