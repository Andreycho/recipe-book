import { Card, CardActionArea, CardContent, CardMedia, Chip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import type { RecipeSummary } from '../types/recipe';

interface RecipeCardProps {
  recipe: RecipeSummary;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card
      sx={(theme) => ({
        height: '100%',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: theme.palette.primary.light,
          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.dark, 0.12)}`,
        },
      })}
    >
      <CardActionArea
        component={Link}
        to={`/recipes/${recipe.id}`}
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <CardMedia
          component="img"
          image={recipe.image}
          alt={recipe.title}
          loading="lazy"
          sx={{ aspectRatio: '4 / 3', objectFit: 'cover', bgcolor: 'divider' }}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5, p: 2 }}>
          <Typography
            variant="h6"
            component="h3"
            title={recipe.title}
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {recipe.title}
          </Typography>
          {recipe.category && (
            <Chip label={recipe.category} size="small" color="primary" variant="outlined" sx={{ alignSelf: 'flex-start', mt: 'auto' }} />
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
