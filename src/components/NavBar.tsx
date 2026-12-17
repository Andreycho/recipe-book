import { useState } from 'react';
import { NavLink, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { SvgIconComponent } from '@mui/icons-material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditNoteIcon from '@mui/icons-material/EditNote';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

interface NavItem {
  label: string;
  to: string;
  icon: SvgIconComponent;
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Recipes', to: '/recipes', icon: MenuBookIcon },
  { label: 'Favorites', to: '/favorites', icon: FavoriteIcon },
  { label: 'My recipes', to: '/my-recipes', icon: EditNoteIcon },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: { xs: 64, md: 72 } }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'inherit', textDecoration: 'none', mr: 'auto' }}
          >
            <RestaurantMenuIcon sx={{ color: 'primary.main' }} aria-hidden="true" />
            <Typography variant="h6" component="span" sx={{ fontSize: '1.35rem' }}>
              Recipe Book
            </Typography>
          </Box>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                color="inherit"
                sx={(theme) => ({
                  '&.active': {
                    color: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  },
                })}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <IconButton
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, width: 44, height: 44 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 280 }} component="nav" aria-label="Main">
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
            <IconButton aria-label="Close menu" onClick={() => setMenuOpen(false)} sx={{ width: 44, height: 44 }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                sx={(theme) => ({
                  minHeight: 48,
                  mx: 1,
                  borderRadius: 2,
                  '&.active': {
                    color: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
                  },
                })}
              >
                <ListItemIcon>
                  <item.icon />
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
