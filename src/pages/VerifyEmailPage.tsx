import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { resendEmail } from '@/features/auth/authSlice';
import Collapse from '@mui/material/Collapse';
import Alert from '@mui/material/Alert';
import { TryAgainPage } from '@/components/tryAgain';
export const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [timer, setTimer] = useState(5);
  const { emailToBeVerified, isLoading, isError, message } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [timer]);

  const handleResendEmail = async () => {
    dispatch(resendEmail({ email: emailToBeVerified }));
  };
  if (emailToBeVerified === '') {
    return <TryAgainPage />;
  }
  return (
    <Container
      component="main"
      maxWidth="sm"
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
        <Box sx={{ mb: 2, color: 'primary.main' }}>
          <MarkEmailUnreadIcon sx={{ fontSize: 60 }} />
        </Box>

        <Typography component="h1" variant="h4" gutterBottom>
          Check Your Inbox
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We have sent a verification link <strong>to {emailToBeVerified}</strong>. Please verify
          your account to continue.
        </Typography>

        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button fullWidth variant="contained" size="large" onClick={() => navigate('/login')}>
            I have Verified My Email
          </Button>

          <Button
            fullWidth
            variant="outlined"
            size="large"
            disabled={timer > 0 || isLoading}
            onClick={handleResendEmail}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : timer > 0 ? (
              `Resend Email in ${timer}s`
            ) : (
              'Resend Verification Email'
            )}
          </Button>
          <Collapse in={isError}>
            <Alert severity="error" sx={{ mb: 2 }}>
              {message}
            </Alert>
          </Collapse>
          <Collapse in={!isError && message !== ''}>
            <Alert
              severity="success"
              sx={{
                width: '100%',
                color: '#2e7d32', // Enforces standard MUI success green font
                fontWeight: 500, // Makes the green text pop a bit more
                backgroundColor: '#edf7ed', // Optional: explicit light green background
              }}
            >
              Verification email sent successfully!
            </Alert>
          </Collapse>
        </Box>
      </Paper>
    </Container>
  );
};
