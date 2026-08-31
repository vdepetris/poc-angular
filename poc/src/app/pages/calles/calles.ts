import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { Georef, Ubicacion } from '../../services/georef';

@Component({
  selector: 'app-calles',
  imports: [FormsModule],
  templateUrl: './calles.html',
  styleUrl: './calles.css',
})
export class Calles implements OnInit {
  private readonly georef = inject(Georef);
  private readonly destroyRef = inject(DestroyRef);

  provincias: Ubicacion[] = [];
  departamentos: Ubicacion[] = [];
  localidades: Ubicacion[] = [];

  provinciaId = '';
  departamentoId = '';
  localidadId = '';
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.cargando = true;
    this.georef.buscarProvincias()
      .pipe(finalize(() => this.cargando = false), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: respuesta => this.provincias = respuesta.provincias ?? [],
        error: () => this.mostrarError(),
      });
  }

  cambiarProvincia(): void {
    this.departamentoId = '';
    this.localidadId = '';
    this.departamentos = [];
    this.localidades = [];
    if (!this.provinciaId) return;

    this.iniciarCarga();
    this.georef.buscarDepartamentos(this.provinciaId)
      .pipe(finalize(() => this.cargando = false), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: respuesta => this.departamentos = respuesta.departamentos ?? [],
        error: () => this.mostrarError(),
      });
  }

  cambiarDepartamento(): void {
    this.localidadId = '';
    this.localidades = [];
    if (!this.departamentoId) return;

    this.iniciarCarga();
    this.georef.buscarLocalidades(this.provinciaId, this.departamentoId)
      .pipe(finalize(() => this.cargando = false), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: respuesta => this.localidades = respuesta.localidades ?? [],
        error: () => this.mostrarError(),
      });
  }

  cambiarLocalidad(): void {
    this.error = '';
  }

  get provinciaSeleccionada(): Ubicacion | null {
    return this.provincias.find(provincia => provincia.id === this.provinciaId) ?? null;
  }

  get departamentoSeleccionado(): Ubicacion | null {
    return this.departamentos.find(departamento => departamento.id === this.departamentoId) ?? null;
  }

  get localidadSeleccionada(): Ubicacion | null {
    return this.localidades.find(localidad => localidad.id === this.localidadId) ?? null;
  }

  private iniciarCarga(): void {
    this.cargando = true;
    this.error = '';
  }

  private mostrarError(): void {
    this.error = 'No se pudieron obtener las opciones.';
  }
}
