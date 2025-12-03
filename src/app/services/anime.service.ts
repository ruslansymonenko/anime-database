import { Injectable } from '@angular/core';
import { Anime } from '../models/anime.model';

@Injectable({
  providedIn: 'root',
})
export class AnimeService {
  private animeData: Anime[] = [
    {
      id: 1,
      title: 'Attack on Titan',
      imageUrl:
        'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop',
      rating: 9.1,
      episodes: 87,
      status: 'Completed',
      genres: ['Action', 'Drama', 'Fantasy'],
      description:
        'Humans are nearly exterminated by giant creatures called Titans. Titans are typically several stories tall and feed on humans.',
      year: 2013,
    },
    {
      id: 2,
      title: 'My Hero Academia',
      imageUrl:
        'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop',
      rating: 8.5,
      episodes: 138,
      status: 'Ongoing',
      genres: ['Action', 'Comedy', 'Superhero'],
      description:
        'A superhero-admiring boy enrolls in a prestigious hero academy and learns what it really means to be a hero.',
      year: 2016,
    },
    {
      id: 3,
      title: 'Demon Slayer',
      imageUrl:
        'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&h=600&fit=crop',
      rating: 8.7,
      episodes: 55,
      status: 'Ongoing',
      genres: ['Action', 'Adventure', 'Supernatural'],
      description:
        'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon.',
      year: 2019,
    },
    {
      id: 4,
      title: 'One Piece',
      imageUrl:
        'https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=400&h=600&fit=crop',
      rating: 8.9,
      episodes: 1100,
      status: 'Ongoing',
      genres: ['Adventure', 'Comedy', 'Fantasy'],
      description:
        'Follows the adventures of Monkey D. Luffy and his pirate crew in order to find the greatest treasure ever left by the legendary Pirate, Gold Roger.',
      year: 1999,
    },
    {
      id: 5,
      title: 'Death Note',
      imageUrl:
        'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop',
      rating: 9.0,
      episodes: 37,
      status: 'Completed',
      genres: ['Mystery', 'Psychological', 'Thriller'],
      description:
        'An intelligent high school student goes on a secret crusade to eliminate criminals from the world after discovering a notebook capable of killing anyone.',
      year: 2006,
    },
    {
      id: 6,
      title: 'Naruto',
      imageUrl:
        'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=600&fit=crop',
      rating: 8.4,
      episodes: 220,
      status: 'Completed',
      genres: ['Action', 'Adventure', 'Martial Arts'],
      description:
        'Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village.',
      year: 2002,
    },
    {
      id: 7,
      title: 'Fullmetal Alchemist: Brotherhood',
      imageUrl:
        'https://images.unsplash.com/photo-1606918801925-e2c914c4b503?w=400&h=600&fit=crop',
      rating: 9.2,
      episodes: 64,
      status: 'Completed',
      genres: ['Action', 'Adventure', 'Drama'],
      description:
        'Two brothers search for a Philosophers Stone after an attempt to revive their deceased mother goes awry and leaves them in damaged physical forms.',
      year: 2009,
    },
    {
      id: 8,
      title: 'Sword Art Online',
      imageUrl:
        'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=600&fit=crop',
      rating: 7.6,
      episodes: 96,
      status: 'Completed',
      genres: ['Action', 'Adventure', 'Fantasy'],
      description:
        'Players of a virtual reality MMORPG find themselves trapped in the game and must clear all 100 floors to escape.',
      year: 2012,
    },
    {
      id: 9,
      title: 'Tokyo Ghoul',
      imageUrl:
        'https://images.unsplash.com/photo-1626278664285-f796b9ee7806?w=400&h=600&fit=crop',
      rating: 7.8,
      episodes: 48,
      status: 'Completed',
      genres: ['Action', 'Drama', 'Horror'],
      description:
        'A Tokyo college student is attacked by a ghoul and becomes a half-ghoul, half-human hybrid who must navigate both worlds.',
      year: 2014,
    },
    {
      id: 10,
      title: 'Jujutsu Kaisen',
      imageUrl:
        'https://images.unsplash.com/photo-1633285190632-e62dd9a2c4c8?w=400&h=600&fit=crop',
      rating: 8.6,
      episodes: 47,
      status: 'Ongoing',
      genres: ['Action', 'Fantasy', 'Supernatural'],
      description:
        'A boy swallows a cursed talisman and becomes possessed by a powerful curse, joining a school of sorcerers to control his newfound powers.',
      year: 2020,
    },
    {
      id: 11,
      title: 'Steins;Gate',
      imageUrl:
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop',
      rating: 9.1,
      episodes: 24,
      status: 'Completed',
      genres: ['Sci-Fi', 'Thriller', 'Drama'],
      description:
        'A group of friends discover a way to send messages to the past and must deal with the consequences of changing history.',
      year: 2011,
    },
    {
      id: 12,
      title: 'Hunter x Hunter',
      imageUrl: null,
      rating: 9.0,
      episodes: 148,
      status: 'Completed',
      genres: ['Action', 'Adventure', 'Fantasy'],
      description:
        'A young boy, Gon, discovers that his father, who left him at a young age, is actually a world-renowned Hunter, a licensed professional.',
      year: 2011,
    },
  ];

  constructor() {}

  getAnimeList(): Anime[] {
    return this.animeData;
  }

  getAnimeById(id: number): Anime | undefined {
    return this.animeData.find((anime) => anime.id === id);
  }
}
