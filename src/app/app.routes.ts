import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { CounterComponent } from './counter.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'counter', component: CounterComponent, title: 'Counter' },
  { path: '**', redirectTo: '' }
];
