import { Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome.component';
import { DashboardComponent } from './components/dashboard.component';
import { authGuard, welcomeGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/welcome',
    pathMatch: 'full'
  },
  {
    path: 'welcome',
    component: WelcomeComponent,
    canActivate: [welcomeGuard]
  },
  {
    path: 'thoughts',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/welcome'
  }
];
