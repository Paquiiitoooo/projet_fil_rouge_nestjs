// DTO pour l'inscription (register)
// Définit les données nécessaires pour créer un compte
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const RegisterSchema = z.object({
  email: z.string().email('Format d\'email invalide'), // email valide obligatoire
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'), // password min 6 caractères
  name: z.string().optional(), // nom optionnel
});

export class RegisterDto extends createZodDto(RegisterSchema) {}
