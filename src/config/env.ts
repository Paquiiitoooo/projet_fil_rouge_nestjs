import z from 'zod';

const envSchema = z.object({
  APP_API_PORT: z.coerce.number().min(1),
  APP_API_KEY: z.string().min(1),
  MONGODB_URI: z.string().startsWith('mongodb://'),
  JWT_SECRET: z.string().min(32, 'Le jeton JWT doit contenir au moins 32 caractères'), // 32 caractères minimum pour la clé secrète
  JWT_EXPIRES_IN: z.string().default('1d'), // durée de validité des tokens (ex: '1d')
});

export type EnvironmentConfig = z.output<typeof envSchema>;

export function validate(config: Record<string, unknown>) {
  return envSchema.parse(config); // parse = parcours afin de vérifier que les variables d'environnement sont valides
}
