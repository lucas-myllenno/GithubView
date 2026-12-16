import { Routes } from '@angular/router';
import { UsuarioPerfilPageComponent } from './pages/usuario-perfil-page/usuario-perfil-page.component';
import { BuscarUsuarioPageComponent } from './pages/buscar-usuario-page/buscar-usuario-page.component';

export const routes: Routes = [
  {
    path: 'search',
    component: BuscarUsuarioPageComponent
  },
  {
    path: 'projects/:username',
    component: UsuarioPerfilPageComponent
  },
  {
    path: '**',
    redirectTo: 'search',
    pathMatch: 'full'
  }
];
