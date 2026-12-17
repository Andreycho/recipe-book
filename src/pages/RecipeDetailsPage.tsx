import { Box, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useRecipe } from '../hooks/useRecipe';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import IngredientList from '../components/IngredientList';
import InstructionSteps from '../components/InstructionSteps';
import YoutubeEmbed from '../components/YoutubeEmbed';
import { splitInstructions } from '../utils/splitInstructions';

export default function RecipeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: recipe, isLoading, isError, refetch } = useRecipe(id);

  function goBack() {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      navigate('/recipes');
    }
  }

  const backButton = (
    <Button onClick={goBack} startIcon={<ArrowBackIcon />} sx={{ alignSelf: 'flex-start' }}>
      Back
    </Button>
  );

  if (isLoading) {
    return <Loading text="Loading recipe..." />;
  }

  if (isError) {
    return (
      <Stack spacing={2}>
        {backButton}
        <ErrorMessage onRetry={() => refetch()} />
      </Stack>
    );
  }

  if (!recipe) {
    return (
      <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', py: { xs: 6, md: 10 } }}>
        <SearchOffIcon sx={{ fontSize: (theme) => theme.spacing(8), color: 'primary.light' }} aria-hidden="true" />
        <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
          Recipe not found
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
          This recipe does not exist or was removed. Try another one from the catalog.
        </Typography>
        <Button variant="contained" component={Link} to="/recipes">
          Browse recipes
        </Button>
      </Stack>
    );
  }

  const steps = splitInstructions(recipe.instructions);

  return (
    <Stack spacing={{ xs: 4, md: 6 }}>
      {backButton}

      <Grid container spacing={{ xs: 3, md: 6 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            component="img"
            src={recipe.image}
            alt={recipe.title}
            sx={{
              width: '100%',
              aspectRatio: '4 / 3',
              objectFit: 'cover',
              borderRadius: 2,
              display: 'block',
              bgcolor: 'divider',
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={2.5}>
            <Typography variant="h1">{recipe.title}</Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {recipe.category && (
                <Chip
                  label={recipe.category}
                  color="primary"
                  clickable
                  component={Link}
                  to={`/recipes?category=${encodeURIComponent(recipe.category)}`}
                />
              )}
              {recipe.area && (
                <Chip
                  label={recipe.area}
                  color="secondary"
                  variant="outlined"
                  clickable
                  component={Link}
                  to={`/recipes?area=${encodeURIComponent(recipe.area)}`}
                />
              )}
            </Stack>
            <Typography color="text.secondary">
              {recipe.ingredients.length} ingredients, {steps.length} steps
            </Typography>
            {/* TODO(Person B): <FavoriteButton recipe={recipe} /> */}
          </Stack>
        </Grid>
      </Grid>

      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, position: { md: 'sticky' }, top: { md: 96 } }}>
            <Typography variant="h2" sx={{ fontSize: '1.5rem', mb: 1 }}>
              Ingredients
            </Typography>
            <IngredientList ingredients={recipe.ingredients} />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="h2" sx={{ fontSize: '1.5rem', mb: 3 }}>
            Instructions
          </Typography>
          <InstructionSteps steps={steps} />
        </Grid>
      </Grid>

      {recipe.youtube && (
        <Box component="section">
          <Typography variant="h2" sx={{ fontSize: '1.5rem', mb: 3 }}>
            Video
          </Typography>
          <YoutubeEmbed url={recipe.youtube} title={`How to make ${recipe.title}`} />
        </Box>
      )}
    </Stack>
  );
}
