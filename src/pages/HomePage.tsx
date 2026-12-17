import { Box, Button, Grid, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { useRandomRecipe } from '../hooks/useRandomRecipe';
import { useCategories } from '../hooks/useCategories';
import FeaturedRecipe from '../components/FeaturedRecipe';
import CategoryTile from '../components/CategoryTile';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const CATEGORY_LIMIT = 12;

export default function HomePage() {
  const randomRecipe = useRandomRecipe();
  const categories = useCategories();

  return (
    <Stack spacing={{ xs: 5, md: 8 }}>
      <Box
        component="section"
        sx={(theme) => ({
          px: { xs: 3, md: 8 },
          py: { xs: 5, md: 9 },
          borderRadius: 2,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.22)} 0%, ${alpha(
            theme.palette.secondary.light,
            0.18,
          )} 100%)`,
        })}
      >
        <Stack spacing={3} sx={{ maxWidth: 640 }}>
          <Typography variant="overline" color="primary">
            Recipe Book
          </Typography>
          <Typography variant="h1">Find your next favourite meal</Typography>
          <Typography color="text.secondary" sx={{ fontSize: '1.15rem' }}>
            Hundreds of recipes from around the world, with step-by-step instructions and videos. Pick a category or
            browse the whole collection.
          </Typography>
          <Box>
            <Button variant="contained" size="large" endIcon={<ArrowForwardIcon />} component={Link} to="/recipes">
              Browse all recipes
            </Button>
          </Box>
        </Stack>
      </Box>

      <Box component="section" aria-label="Recipe of the day">
        {randomRecipe.isLoading && <Loading text="Finding the recipe of the day..." />}
        {randomRecipe.isError && <ErrorMessage onRetry={() => randomRecipe.refetch()} />}
        {randomRecipe.data && <FeaturedRecipe recipe={randomRecipe.data} onShuffle={() => randomRecipe.refetch()} />}
      </Box>

      <Box component="section">
        <Stack
          direction="row"
          sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap' }}
        >
          <Box>
            <Typography variant="h2">Browse by category</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              From quick breakfasts to slow-cooked dinners.
            </Typography>
          </Box>
          <Button component={Link} to="/recipes" endIcon={<ArrowForwardIcon />}>
            See all recipes
          </Button>
        </Stack>

        {categories.isLoading && <Loading text="Loading categories..." />}
        {categories.isError && <ErrorMessage onRetry={() => categories.refetch()} />}
        {categories.data && (
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {categories.data.slice(0, CATEGORY_LIMIT).map((category) => (
              <Grid key={category.id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <CategoryTile category={category} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Stack>
  );
}
