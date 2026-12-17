import { Divider, List, ListItem, ListItemText, Typography } from '@mui/material';
import { Fragment } from 'react';
import type { Ingredient } from '../types/recipe';

interface IngredientListProps {
  ingredients: Ingredient[];
}

export default function IngredientList({ ingredients }: IngredientListProps) {
  return (
    <List disablePadding>
      {ingredients.map((ingredient, index) => (
        <Fragment key={`${ingredient.name}-${index}`}>
          {index > 0 && <Divider component="li" />}
          <ListItem disableGutters sx={{ gap: 2, py: 1.25 }}>
            <ListItemText primary={ingredient.name} sx={{ m: 0, textTransform: 'capitalize' }} />
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right', flexShrink: 0, maxWidth: '50%' }}>
              {ingredient.measure}
            </Typography>
          </ListItem>
        </Fragment>
      ))}
    </List>
  );
}
