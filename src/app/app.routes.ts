import { Routes } from '@angular/router';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

export const routes: Routes = [
  { path: '', redirectTo: '/liste', pathMatch: 'full' },
  { path: 'liste', component: ListeContactsComponent },
  { path: 'formulaire', component: FormulaireContactComponent },
  { path: 'stats', component: StatsContactsComponent },
  { path: '**', redirectTo: '/liste' }
];