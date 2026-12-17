import { Typography } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import CatalogPage from './pages/CatalogPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Typography>Home - in progress</Typography>} />
        <Route path="/recipes" element={<CatalogPage />} />
        <Route path="/recipes/:id" element={<Typography>Recipe details - in progress</Typography>} />
        <Route path="/favorites" element={<Typography>Favorites - in progress</Typography>} />
        <Route path="/my-recipes" element={<Typography>My recipes - in progress</Typography>} />
        <Route path="*" element={<Typography>404 - Page not found</Typography>} />
      </Route>
    </Routes>
  );
}
