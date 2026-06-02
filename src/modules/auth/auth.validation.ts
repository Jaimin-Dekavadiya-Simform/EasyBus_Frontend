import z from 'zod';

export const loginSchema = z.object({
  email: z.string('Please enter your Email').email('Please enter a valid email'),
  password: z
    .string('Please enter your Password')
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Password must include uppercase, lowercase, number, special character and be at least 8 characters long',
    ),
});

export const registerSchema = z.object({
  email: z.email('Please enter a Valid Email'),
  password: z
    .string('Please enter your Password')
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Password must include uppercase, lowercase, number, special character and be at least 8 characters long',
    ),
  firstName: z
    .string('Please enter your first name')
    .min(3, 'FirstName Should be greater than 3 characters'),
  lastName: z
    .string('Please enter your last name')
    .min(3, 'LastName Should be greater than 3 characters'),
});

export type LoginFormInput = z.infer<typeof loginSchema>;
export type RegisterFormInput = z.infer<typeof registerSchema>;
