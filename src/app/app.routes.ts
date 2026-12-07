import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Conferences } from './conferences/conferences';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { InscriptionConference } from './inscription-conference/inscription-conference';
import { ConferenceDetails } from './conference-details/conference-details';
import { Confirmation } from './confirmation/confirmation';
import { NotFound } from './not-found/not-found';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'profile', loadComponent: () => import('./profile/profile').then(m => m.Profile) },
  { path: 'contact', loadComponent: () => import('./contact/contact').then(m => m.Contact) },
  { path: 'speakers', loadComponent: () => import('./speakers/speakers').then(m => m.Speakers) },
  { path: 'payment', loadComponent: () => import('./payment/payment').then(m => m.Payment) },
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes) },
  { path: 'conferences', component: Conferences, children: [
    { path: 'inscription/:id/:title', component: InscriptionConference }
  ] },
  { path: 'conferences/:id', component: ConferenceDetails },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notifications },
  { path: 'inscription/:id/:title', component: InscriptionConference },
  { path: 'confirmation', component: Confirmation },
  { path: '**', component: NotFound }
];
