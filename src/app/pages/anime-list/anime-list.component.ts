import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  animeList: Anime[] = [];

  constructor(private animeService: AnimeService) {}

  ngOnInit(): void {
    this.animeList = this.animeService.getAnimeList();
  }
}
