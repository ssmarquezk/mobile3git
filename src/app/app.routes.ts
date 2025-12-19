import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'tutoriales',
    loadComponent: () => import('./pages/tutoriales/tutoriales.page').then((m) => m.TutorialesPage)
  },
  {
    path: 'tutorial-detalle/:id',
    loadComponent: () => import('./pages/tutorial-detalle/tutorial-detalle.page').then((m) => m.TutorialDetallePage)
  },
  {
    path: 'agregar-tutorial',
    loadComponent: () => import('./pages/agregar-tutorial/agregar-tutorial.page').then((m) => m.AgregarTutorialPage)
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.page').then((m) => m.AdminPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then((m) => m.PerfilPage)
  },
  {
    path: 'mi-usuario',
    loadComponent: () => import('./pages/mi-usuario/mi-usuario.page').then((m) => m.MiUsuarioPage)
  }
];