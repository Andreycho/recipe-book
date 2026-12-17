import { Card, CardActionArea, CardMedia, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import type { Category } from '../types/recipe';

interface CategoryTileProps {
  category: Category;
}

export default function CategoryTile({ category }: CategoryTileProps) {
  return (
    <Card
      sx={(theme) => ({
        height: '100%',
        '&:hover': { transform: 'translateY(-4px)', borderColor: theme.palette.primary.light },
      })}
    >
      <CardActionArea
        component={Link}
        to={`/recipes?category=${encodeURIComponent(category.name)}`}
        sx={{ height: '100%', p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}
      >
        <CardMedia
          component="img"
          image={category.image}
          alt=""
          loading="lazy"
          sx={(theme) => ({
            width: '100%',
            aspectRatio: '3 / 2',
            objectFit: 'contain',
            p: 1,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.primary.light, 0.12),
          })}
        />
        <Typography variant="subtitle1" component="h3">
          {category.name}
        </Typography>
      </CardActionArea>
    </Card>
  );
}
