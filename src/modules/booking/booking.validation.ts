import z from 'zod';

export const passengerSchema = z.object({
  seatId: z.string(),
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),
  age: z.coerce
    .number<unknown>('Age is required')
    .int('Age must be a whole number')
    .min(1, 'Age must be at least 1')
    .max(120, 'Age must not exceed 120'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
});

export const passengersFormSchema = z.object({
  passengers: z.array(passengerSchema),
});

export type PassengersFormInput = z.input<typeof passengersFormSchema>;
export type PassengersFormOutput = z.output<typeof passengersFormSchema>;
