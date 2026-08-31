import { Component, input } from '@angular/core';
import { DatosFormulario } from '../formulario/formulario';

@Component({
  selector: 'app-aviso',
  templateUrl: './aviso.html',
  styleUrl: './aviso.css',
})
export class Aviso {
  readonly datos = input<DatosFormulario | null>(null);
}