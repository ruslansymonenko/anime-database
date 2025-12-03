import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AnimeListComponent } from './pages/anime-list/anime-list.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'anime-list', component: AnimeListComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' },
];
