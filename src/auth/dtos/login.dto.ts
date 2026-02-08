// Définit les données nécessaires pour se connecter, page connexion
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const LoginSchema = z.object({
  email: z.string().email('Format d\'email invalide'), // doit être un email valide
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'), // min 6 caractères
});

export class LoginDto extends createZodDto(LoginSchema) {}
