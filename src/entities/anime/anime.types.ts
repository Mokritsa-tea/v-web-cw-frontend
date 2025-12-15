export interface IGenre {
  id: number;
  name: string;
}

export interface IAnime {
  id: number;
  shikimoriId: number;
  title: string;
  description?: string;
  posterUrl?: string;
  ratingAvg: number;
  episodes: number;
  status: string;
  genres: IGenre[];
}
