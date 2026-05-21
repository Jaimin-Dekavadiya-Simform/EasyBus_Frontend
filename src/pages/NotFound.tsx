import { Box, Button, Container, Typography } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '80vh',
          textAlign: 'center',
        }}
      >
        <SearchOffIcon
          sx={{
            fontSize: 100,
            color: 'text.secondary',
            mb: 2,
          }}
        />

        <Typography variant="h2" component="h1" gutterBottom>
          404
        </Typography>

        <Typography variant="h5" color="text.primary" gutterBottom>
          Page Not Found
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 'sm' }}>
          The page you are looking for might have been removed, had its name changed, or is
          temporarily unavailable.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={() => navigate('/')}
          sx={{ borderRadius: 2, textTransform: 'none', px: 4 }}
        >
          Back to Home
        </Button>
      </Box>
    </Container>
  );
};
