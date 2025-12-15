import { Link } from 'react-router-dom';

export const HomePage = () => (
  <div>
    <h1>Anime Catalog</h1>
    <Link to="/login">Login</Link> | <Link to="/register">Register</Link> |{' '}
    <Link to="/catalog">Catalog</Link>
  </div>
);
