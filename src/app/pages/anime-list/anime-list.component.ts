import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { AnimeCardComponent } from '../../components/anime-card/anime-card.component';
import {
  AnimeService,
  AnimeFilters,
  PaginatedAnimeResponse,
} from '../../services/anime.service';

@Component({
  selector: 'app-anime-list',
  imports: [CommonModule, AnimeCardComponent, FormsModule],
  templateUrl: './anime-list.component.html',
  styleUrl: './anime-list.component.css',
})
export class AnimeListComponent implements OnInit {
  animeData$!: Observable<PaginatedAnimeResponse>;
  isLoading = false;

  currentPage = 1;
  itemsPerPage = 12;

  filters: AnimeFilters = {
    orderBy: 'score',
    sort: 'desc',
  };

  statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'airing', label: 'Airing' },
    { value: 'complete', label: 'Completed' },
    { value: 'upcoming', label: 'Upcoming' },
  ];

  sortOptions = [
    { value: 'score', label: 'Rating' },
    { value: 'title', label: 'Title' },
    { value: 'episodes', label: 'Episodes' },
    { value: 'start_date', label: 'Release Date' },
  ];

  sortDirectionOptions = [
    { value: 'desc', label: 'Descending' },
    { value: 'asc', label: 'Ascending' },
  ];

  constructor(private animeService: AnimeService) {}

  ngOnInit(): void {
    this.loadAnime();
  }

  loadAnime(): void {
    this.isLoading = true;
    const cleanFilters: AnimeFilters = {
      orderBy: this.filters.orderBy,
      sort: this.filters.sort,
    };

    if (this.filters.status) {
      cleanFilters.status = this.filters.status;
    }

    this.animeData$ = this.animeService.getAnimeWithPagination(
      this.currentPage,
      this.itemsPerPage,
      cleanFilters
    );
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadAnime();
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadAnime();
  }

  nextPage(): void {
    this.currentPage++;
    this.loadAnime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadAnime();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadAnime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getPageNumbers(lastPage: number): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(lastPage, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }
}
