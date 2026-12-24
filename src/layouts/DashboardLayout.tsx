import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppBar, IconButton, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Navbar } from './navbar/Navbar';

export const DashboardLayout = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-[100vh] bg-gray-100">
      {!isDesktop && (
        <AppBar position="fixed" color="default" elevation={1}>
          <Toolbar variant="dense">
            <IconButton
              edge="start"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              EasyBus
            </Typography>
          </Toolbar>
        </AppBar>
      )}
      <Navbar
        isDesktop={isDesktop}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <main className="flex-1 min-w-0 overflow-auto p-2">
        {!isDesktop && <Toolbar variant="dense" />}
        <Outlet />
      </main>
    </div>
  );
};
