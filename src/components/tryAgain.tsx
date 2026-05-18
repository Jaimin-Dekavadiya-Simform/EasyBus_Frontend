import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export const TryAgainPage = () => {
  const navigate = useNavigate();

  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{ height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <Typography component="h1" variant="h5" gutterBottom>
          Something Went Wrong
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We encountered an issue processing your request. Please try again.
        </Typography>

        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button fullWidth variant="contained" size="large" onClick={() => navigate('/login')}>
            Go to Login
          </Button>

          <Button fullWidth variant="outlined" size="large" onClick={() => navigate('/register')}>
            Create an Account
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};
