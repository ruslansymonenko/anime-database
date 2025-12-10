import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AnimeListComponent } from './pages/anime-list/anime-list.component';
import { AboutComponent } from './pages/about/about.component';
import { AnimeDetailComponent } from './pages/anime-detail/anime-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'anime-list', component: AnimeListComponent },
  { path: 'anime/:id', component: AnimeDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' },
];
