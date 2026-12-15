import { Routes } from '@angular/router';
import { ProjectsInfoPageComponent } from './pages/projects-info-page/projects-info-page.component';
import { UserSearchPageComponent } from './pages/user-search-page/user-search-page.component';

export const routes: Routes = [
  {
    path: 'search',
    component: UserSearchPageComponent
  },
  {
    path: 'projects/:username',
    component: ProjectsInfoPageComponent
  },
  {
    path: '**',
    redirectTo: 'search',
    pathMatch: 'full'
  }
];
