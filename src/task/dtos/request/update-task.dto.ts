// Tous les champs sont optionnels car on peut modifier juste un champ, modification des tâches
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const UpdateTaskSchema = z.object({
  title: z.string().min(1).optional(), // si on envoie title, il doit faire min 1 caractère
  description: z.string().optional(), // description 
  status: z.enum(['todo', 'in_progress', 'done']).optional(), // defintion du status
  dueDate: z.string().datetime().optional(), // date  au format ISO
});

export class UpdateTaskDto extends createZodDto(UpdateTaskSchema) {}
