import { useEffect, useState } from 'react';
import { api } from '../../shared/api/api';

interface IReview {
  id: number;
  rating: number;
  text?: string;
  user: { id: number; email: string };
}

export const ReviewList = ({ animeId }: { animeId: number }) => {
  const [reviews, setReviews] = useState<IReview[]>([]);

  useEffect(() => {
    api.get(`/reviews/anime/${animeId}`).then((res) => setReviews(res.data));
  }, [animeId]);

  return (
    <div>
      <h3>Reviews</h3>
      {reviews.map((r) => (
        <div key={r.id}>
          <b>{r.user.email}</b>: {r.rating}/10 - {r.text}
        </div>
      ))}
    </div>
  );
};
