import { LoginFormInput, loginSchema } from '@/modules/auth/auth.validation';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Controller } from 'react-hook-form';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { loginUser } from '@/modules/auth/auth.service';
import Collapse from '@mui/material/Collapse';
import Alert from '@mui/material/Alert';
import { useNavigate, useLocation } from 'react-router-dom';
import Link from '@mui/material/Link';
import { StatusMessage } from '@/types/response.types';

export const LoginPage = () => {
  const dispatch = useAppDispatch();
  const { isError, isLoading, message } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    const result = await dispatch(loginUser(data)).unwrap();
    if (result.status === StatusMessage.PENDING_VERIFICATION) {
      navigate('/verifyEmail');
    } else {
      navigate(from);
    }
  };
  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{ height: ['90vh'], display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Paper
        elevation={3}
        sx={{ p: 4, mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <Typography component="h1" variant="h5" gutterBottom>
          Sign In
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ mt: 1, width: '100%' }}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                autoComplete="email"
                error={!!errors.email}
                helperText={errors.email ? errors.email.message : ''}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                margin="normal"
                required
                fullWidth
                label="Password"
                type="password"
                id="password"
                autoComplete="current-password"
                error={!!errors.password}
                helperText={errors.password ? errors.password.message : ''}
              />
            )}
          />
          <Collapse in={isError}>
            <Alert severity="error" sx={{ mb: 2 }}>
              {message}
            </Alert>
          </Collapse>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isLoading}
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </Button>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
            <Link href="/register" variant="body2" underline="hover">
              {"Don't have an account? Sign Up"}
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};
