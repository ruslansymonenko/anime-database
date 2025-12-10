export interface Anime {
  id: number;
  title: string;
  imageUrl: string | null;
  rating: number;
  episodes: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  genres: string[];
  description: string;
  year: number;
}

export interface JikanAnimeResponse {
  data: JikanAnime[];
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
  };
}

export interface JikanAnime {
  mal_id: number;
  title: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
  score: number | null;
  episodes: number | null;
  status: string;
  genres: Array<{ mal_id: number; name: string }>;
  synopsis: string | null;
  year: number | null;
  airing: boolean;
}
