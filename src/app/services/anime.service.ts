import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { Anime, JikanAnimeResponse, JikanAnime } from '../models/anime.model';

export interface AnimeFilters {
  status?: 'airing' | 'complete' | 'upcoming';
  rating?: string;
  orderBy?: 'score' | 'title' | 'episodes' | 'start_date';
  sort?: 'asc' | 'desc';
  genre?: string;
}

export interface PaginatedAnimeResponse {
  animeList: Anime[];
  pagination: {
    currentPage: number;
    lastPage: number;
    hasNextPage: boolean;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AnimeService {
  private readonly API_URL = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  getTopAnimeFromAPI(
    page: number = 1,
    limit: number = 25
  ): Observable<Anime[]> {
    return this.http
      .get<JikanAnimeResponse>(
        `${this.API_URL}/top/anime?page=${page}&limit=${limit}`
      )
      .pipe(
        map((response) =>
          response.data.map((anime) => this.mapJikanAnimeToAnime(anime))
        ),
        catchError(this.handleError<Anime[]>('getTopAnimeFromAPI', []))
      );
  }

  getAnimeWithPagination(
    page: number = 1,
    limit: number = 12,
    filters?: AnimeFilters
  ): Observable<PaginatedAnimeResponse> {
    let url = `${this.API_URL}/anime?page=${page}&limit=${limit}`;

    if (filters) {
      if (filters.status) url += `&status=${filters.status}`;
      if (filters.rating) url += `&rating=${filters.rating}`;
      if (filters.orderBy) url += `&order_by=${filters.orderBy}`;
      if (filters.sort) url += `&sort=${filters.sort}`;
      if (filters.genre) url += `&genres=${filters.genre}`;
    }

    return this.http.get<JikanAnimeResponse>(url).pipe(
      map((response) => ({
        animeList: response.data.map((anime) =>
          this.mapJikanAnimeToAnime(anime)
        ),
        pagination: {
          currentPage: response.pagination.current_page,
          lastPage: response.pagination.last_visible_page,
          hasNextPage: response.pagination.has_next_page,
        },
      })),
      catchError(
        this.handleError<PaginatedAnimeResponse>('getAnimeWithPagination', {
          animeList: [],
          pagination: { currentPage: 1, lastPage: 1, hasNextPage: false },
        })
      )
    );
  }

  searchAnimeFromAPI(query: string, page: number = 1): Observable<Anime[]> {
    return this.http
      .get<JikanAnimeResponse>(
        `${this.API_URL}/anime?q=${query}&page=${page}&limit=25`
      )
      .pipe(
        map((response) =>
          response.data.map((anime) => this.mapJikanAnimeToAnime(anime))
        ),
        catchError(this.handleError<Anime[]>('searchAnimeFromAPI', []))
      );
  }

  getAnimeByIdFromAPI(id: number): Observable<Anime | null> {
    return this.http
      .get<{ data: JikanAnime }>(`${this.API_URL}/anime/${id}`)
      .pipe(
        map((response) => this.mapJikanAnimeToAnime(response.data)),
        catchError(this.handleError<Anime | null>('getAnimeByIdFromAPI', null))
      );
  }

  private mapJikanAnimeToAnime(jikanAnime: JikanAnime): Anime {
    return {
      id: jikanAnime.mal_id,
      title: jikanAnime.title,
      imageUrl:
        jikanAnime.images.jpg.large_image_url ||
        jikanAnime.images.jpg.image_url,
      rating: jikanAnime.score || 0,
      episodes: jikanAnime.episodes || 0,
      status: this.mapStatus(jikanAnime.status, jikanAnime.airing),
      genres: jikanAnime.genres.map((g) => g.name),
      description: jikanAnime.synopsis || 'No description available.',
      year: jikanAnime.year || new Date().getFullYear(),
    };
  }

  private mapStatus(
    status: string,
    airing: boolean
  ): 'Ongoing' | 'Completed' | 'Upcoming' {
    if (status === 'Finished Airing') return 'Completed';
    if (status === 'Currently Airing' || airing) return 'Ongoing';
    if (status === 'Not yet aired') return 'Upcoming';
    return 'Completed';
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: HttpErrorResponse): Observable<T> => {
      console.error(`${operation} failed:`, error.message);
      return of(result as T);
    };
  }
}
