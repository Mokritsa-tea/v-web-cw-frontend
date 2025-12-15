import { useEffect, useState } from 'react';
import { api } from '../shared/api/api';
import type { IAnime } from '../entities/anime/anime.types';
import { ReviewList } from '../features/reviews/ReviewList';

export const CatalogPage = () => {
  const [animeList, setAnimeList] = useState<IAnime[]>([]);

  useEffect(() => {
    api.get('/anime').then((res) => setAnimeList(res.data));
  }, []);

  return (
    <div>
      <h1>Anime Catalog</h1>
      {animeList.map((a) => (
        <div key={a.id}>
          <h2>{a.title}</h2>
          <p>{a.description}</p>
          <p>Rating: {a.ratingAvg}</p>
          <ReviewList animeId={a.id} />
          <hr />
        </div>
      ))}
    </div>
  );
};
