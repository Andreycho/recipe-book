import { Box, Grid, Typography } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import RecipeCard from './RecipeCard';
import type { RecipeSummary } from '../types/recipe';

interface RecipeGridProps {
  recipes: RecipeSummary[];
  emptyText?: string;
}

export default function RecipeGrid({
  recipes,
  emptyText = 'No recipes found. Try a different search or filter.',
}: RecipeGridProps) {
  if (recipes.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 2,
          color: 'text.secondary',
          border: 1,
          borderStyle: 'dashed',
          borderColor: 'divider',
          borderRadius: 2,
          bgcolor: 'background.paper',
        }}
      >
        <SearchOffIcon sx={{ fontSize: (theme) => theme.spacing(6), mb: 1, color: 'primary.light' }} aria-hidden="true" />
        <Typography>{emptyText}</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      {recipes.map((recipe) => (
        <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <RecipeCard recipe={recipe} />
        </Grid>
      ))}
    </Grid>
  );
}
