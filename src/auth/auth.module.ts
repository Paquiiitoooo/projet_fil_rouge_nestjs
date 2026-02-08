// Module pour l'authentification
// Déclare les controllers, services et configure JWT
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../user/user.module';
import { EnvironmentConfig } from '../config/env';

@Module({
  imports: [
    UsersModule, // importe le module User pour utiliser UserService
    // Configuration du module JWT
    JwtModule.registerAsync({
      imports: [ConfigModule], // besoin de ConfigModule pour lire les variables d'env
      global: true, // global = accessible partout dans l'app sans réimporter
      // useFactory = fonction qui configure JWT avec les valeurs du .env
      useFactory: (configService: ConfigService<EnvironmentConfig, true>) => ({
        secret: configService.get('JWT_SECRET'), // clé secrète pour signer les tokens
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRES_IN'), // durée de vie du token (ex: '1d')
        },
      }),
      inject: [ConfigService], // injecte ConfigService dans useFactory
    }),
  ],
  providers: [AuthService], // services disponibles dans ce module
  controllers: [AuthController], // controllers de ce module
  exports: [AuthService], // exporte AuthService pour l'utiliser ailleurs
})
export class AuthModule {}
