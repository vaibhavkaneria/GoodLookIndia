import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', loadComponent: () => import('./pages/login/login.component').then(c => c.LoginComponent) },
    { path: 'register', loadComponent: () => import('./pages/register/register.component').then(c => c.RegisterComponent) },
    { path: 'outfits', loadComponent: () => import('./pages/outfits/outfits.component').then(c => c.OutfitsComponent) },
    // TODO: Add outfit details route when component is created
    // { path: 'outfits/:id', loadComponent: () => import('./pages/outfit-details/outfit-details.component').then(c => c.OutfitDetailsComponent) },
    { path: '**', redirectTo: '' },
];