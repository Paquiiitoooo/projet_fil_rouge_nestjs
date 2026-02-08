// DTO = Data Transfer Object, définit la structure des données qu'on reçoit, créé automatiquement par NestJS et permet de valider les données reçues
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

// z.object = définit un objet avec des champs, zod permet de valider les données reçues
const CreateTaskSchema = z.object({
  title: z.string().min(1, 'Le titre est requis'), // string obligatoire, min 1 caractère
  description: z.string().optional(), // string optionnel
  status: z.enum(['todo', 'in_progress', 'done']).default('todo'), // enum avec valeurs possibles, défaut = 'todo'
  dueDate: z.string().datetime().optional(), // date optionnelle au format ISO
});

// createZodDto = transforme le schema Zod en DTO NestJS
// ça valide automatiquement les données reçues
export class CreateTaskDto extends createZodDto(CreateTaskSchema) {}
