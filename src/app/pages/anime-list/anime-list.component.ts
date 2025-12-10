import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { AnimeCardComponent } from '../../components/anime-card/anime-card.component';
import { AnimeService } from '../../services/anime.service';
import { Anime } from '../../models/anime.model';

@Component({
  selector: 'app-anime-list',
  imports: [CommonModule, AnimeCardComponent],
  templateUrl: './anime-list.component.html',
  styleUrl: './anime-list.component.css',
})
export class AnimeListComponent implements OnInit {
  animeList$!: Observable<Anime[]>;
  isLoading = true;

  constructor(private animeService: AnimeService) {}

  ngOnInit(): void {
    this.loadAnimeFromAPI();
  }

  loadAnimeFromAPI(): void {
    this.isLoading = true;
    this.animeList$ = this.animeService.getTopAnimeFromAPI(1, 25);
  }
}
