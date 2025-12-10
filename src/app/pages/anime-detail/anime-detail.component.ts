import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { AnimeService } from '../../services/anime.service';
import { Anime } from '../../models/anime.model';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-anime-detail',
  imports: [CommonModule, ButtonComponent],
  templateUrl: './anime-detail.component.html',
  styleUrl: './anime-detail.component.css',
})
export class AnimeDetailComponent implements OnInit {
  anime$!: Observable<Anime | null>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private animeService: AnimeService
  ) {}

  ngOnInit(): void {
    this.anime$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = Number(params.get('id'));
        if (id) {
          return this.animeService.getAnimeByIdFromAPI(id);
        }
        return of(null);
      }),
      catchError(() => {
        return of(null);
      })
    );
  }

  goBack(): void {
    this.router.navigate(['/anime-list']);
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = '/no-img.jpg';
  }
}
