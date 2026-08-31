import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

const tienePermiso = true;

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  return tienePermiso
    ? true
    : router.createUrlTree(['/']);
};

// Creamos una funcion que nos permite proteger las rutas de nuestra aplicacion, en este caso la ruta del formulario. Si el usuario no tiene permiso para acceder a la ruta, se redirige a la pagina de inicio.