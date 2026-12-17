import { Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

interface FeaturedRecipeProps {
  recipe: Recipe;
  onShuffle?: () => void;
}

export default function FeaturedRecipe({ recipe, onShuffle }: FeaturedRecipeProps) {
  return (
    <Card sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
      <CardMedia
        component="img"
        image={recipe.image}
        alt={recipe.title}
        sx={{
          width: { xs: '100%', md: '50%' },
          aspectRatio: { xs: '4 / 3', md: 'auto' },
          objectFit: 'cover',
          bgcolor: 'divider',
        }}
      />
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, p: { xs: 3, md: 5 } }}>
        <Typography variant="overline" color="secondary">
          Recipe of the day
        </Typography>
        <Typography variant="h3" component="h2">
          {recipe.title}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {recipe.category && <Chip label={recipe.category} color="primary" />}
          {recipe.area && <Chip label={recipe.area} variant="outlined" />}
          <Chip label={`${recipe.ingredients.length} ingredients`} variant="outlined" />
        </Stack>
        <Typography
          color="text.secondary"
          sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {recipe.instructions}
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 'auto', pt: 1 }}>
          <Button variant="contained" endIcon={<ArrowForwardIcon />} component={Link} to={`/recipes/${recipe.id}`}>
            View recipe
          </Button>
          {onShuffle && (
            <Button variant="outlined" startIcon={<RefreshIcon />} onClick={onShuffle}>
              Another recipe
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
