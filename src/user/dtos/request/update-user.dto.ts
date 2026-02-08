import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const updateUserBodyDtoSchema = z.object({
  name: z.string().optional(),
});

export class UpdateUserBodyDto extends createZodDto(updateUserBodyDtoSchema) {}
