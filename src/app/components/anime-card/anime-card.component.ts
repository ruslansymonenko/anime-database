import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Anime } from '../../models/anime.model';

@Component({
  selector: 'app-anime-card',
  imports: [CommonModule],
  templateUrl: './anime-card.component.html',
  styleUrl: './anime-card.component.css',
})
export class AnimeCardComponent {
  @Input() anime!: Anime;

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = '/no-img.jpg';
  }
}
