import { Routes } from '@angular/router';
export const adminRoutes: Routes = [
  { path: '', loadComponent: () => import('./admin').then(m => m.Admin), children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
    { path: 'users', loadComponent: () => import('./users/users').then(m => m.Users) },
    { path: 'statistics', loadComponent: () => import('./statistics/statistics').then(m => m.Statistics) },
    { path: 'conferences', loadComponent: () => import('./manage-conferences/manage-conferences').then(m => m.ManageConferences) },
    { path: 'speakers', loadComponent: () => import('./manage-speakers/manage-speakers').then(m => m.ManageSpeakers) }
  ] }
];
