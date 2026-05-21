import { Box, Button, Container, Typography } from '@mui/material';
import GppBadIcon from '@mui/icons-material/GppBad';
import { useNavigate } from 'react-router-dom';

export const UnauthorizedPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    // You can use navigate(-1) to go to the previous page,
    // or hardcode a safe route like navigate('/')
    navigate('/');
  };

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
        <GppBadIcon
          sx={{
            fontSize: 100,
            color: 'error.main',
            mb: 2,
          }}
        />

        <Typography variant="h2" gutterBottom>
          403
        </Typography>

        <Typography variant="h5" color="text.primary" gutterBottom>
          Access Denied
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 'sm' }}>
          You do not have the necessary permissions to view this page. If you believe this is a
          mistake, please contact your administrator.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleGoBack}
          sx={{ borderRadius: 2, textTransform: 'none', px: 4 }}
        >
          Return to Dashboard
        </Button>
      </Box>
    </Container>
  );
};
