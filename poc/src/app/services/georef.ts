import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Ubicacion {
  id: string;
  nombre: string;
}

export interface Calle {
  id: string;
  nombre: string;
  categoria: string;
  nomenclatura: string;
  provincia: Ubicacion;
  departamento: Ubicacion;
  localidad?: Ubicacion;
}

export interface RespuestaUbicaciones {
  provincias?: Ubicacion[];
  departamentos?: Ubicacion[];
  localidades?: Ubicacion[];
  cantidad: number;
  total: number;
  inicio: number;
}

export interface RespuestaCalles {
  calles: Calle[];
  cantidad: number;
  total: number;
  inicio: number;
}

@Injectable({ providedIn: 'root' })
export class Georef {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://apis.datos.gob.ar/georef/api';

  buscarProvincias(): Observable<RespuestaUbicaciones> {
    return this.http.get<RespuestaUbicaciones>(`${this.baseUrl}/provincias`, {
      params: this.parametros(),
    });
  }

  buscarDepartamentos(provinciaId: string): Observable<RespuestaUbicaciones> {
    return this.http.get<RespuestaUbicaciones>(`${this.baseUrl}/departamentos`, {
      params: this.parametros().set('provincia', provinciaId),
    });
  }

  buscarLocalidades(provinciaId: string, departamentoId: string): Observable<RespuestaUbicaciones> {
    const params = this.parametros()
      .set('provincia', provinciaId)
      .set('departamento', departamentoId);
    return this.http.get<RespuestaUbicaciones>(`${this.baseUrl}/localidades`, { params });
  }

  buscarCalles(provinciaId: string, departamentoId: string, localidadId: string): Observable<RespuestaCalles> {
    const params = this.parametros()
      .set('provincia', provinciaId)
      .set('departamento', departamentoId)
      .set('localidad', localidadId);
    return this.http.get<RespuestaCalles>(`${this.baseUrl}/calles`, { params });
  }

  private parametros(): HttpParams {
    return new HttpParams().set('max', 5000).set('orden', 'nombre');
  }
}
