import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { FormularioPage } from './pages/formulario-page/formulario-page';
import { Inicio } from './pages/inicio/inicio';
import { Calles } from './pages/calles/calles';
export const routes: Routes = [
  {
    path: '',
    component: Inicio,
  },
  {
    path: 'calles',
    component: Calles,
  },
  {
    path: 'formulario',
    component: FormularioPage,
    canActivate: [authGuard],
  },
];
//Aqui se hace el ruteo de los componentes de la aplicacion, se pueden agregar rutas hijas y rutas con parametros.