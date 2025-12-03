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
