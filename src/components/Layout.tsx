import { Outlet } from 'react-router-dom';
import { Box, Container, Link, Typography } from '@mui/material';
import NavBar from './NavBar';

export default function Layout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Link
        href="#main-content"
        sx={(theme) => ({
          position: 'absolute',
          left: theme.spacing(2),
          top: theme.spacing(-8),
          zIndex: theme.zIndex.tooltip,
          p: 1.5,
          bgcolor: 'background.paper',
          borderRadius: 1,
          '&:focus': { top: theme.spacing(2) },
        })}
      >
        Skip to content
      </Link>

      <NavBar />

      <Container component="main" id="main-content" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 3, md: 5 } }}>
        <Outlet />
      </Container>

      <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper', py: 3 }}>
        <Container
          maxWidth="lg"
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Recipe Book
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Recipes from{' '}
            <Link href="https://www.themealdb.com" target="_blank" rel="noopener noreferrer">
              TheMealDB
            </Link>
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
