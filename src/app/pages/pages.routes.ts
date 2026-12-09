import { Administration } from './administration/administration';
import { AuthGuard } from '../core/guards/auth.guard';
import { Degree } from './degree/degree';
import { Home } from './home/home';
import { MainLayout } from '../layouts/main-layout/main-layout';
import { NotFound } from './not-found/not-found';
import { Routes } from '@angular/router';
import { SignIn } from './sign-in/sign-in';

export const PageRoutes: Routes = [
  { path: 'signin', component: SignIn },
  {
    path: '',
    canActivate: [AuthGuard],
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'administration', component: Administration },
      { path: 'degree', component: Degree },
      { path: 'home', component: Home },
      {
        path: 'sandbox',
        loadChildren: () => import('./sandboxes/sandboxes.routes').then((m) => m.SandboxRoutes),
      },
    ],
  },
  {
    path: 'samples',
    loadChildren: () => import('./samples/samples.routes').then((m) => m.SampleRoutes),
  },
  { path: '**', component: NotFound },
];
