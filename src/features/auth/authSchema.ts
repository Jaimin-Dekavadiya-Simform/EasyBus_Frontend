import z from 'zod';

export const loginSchema = z.object({
  email: z.email('Please enter a Valid Email'),
  password: z
    .string('Please enter your Password')
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Password must include uppercase, lowercase, number, special character and be at least 8 characters long',
    ),
});

export type LoginFormInput = z.infer<typeof loginSchema>;
