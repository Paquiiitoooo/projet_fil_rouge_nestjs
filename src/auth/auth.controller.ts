import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';

// Controller pour l'authentification (register, login, profile)
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // POST /auth/register - Inscription (pas protégé, tout le monde peut s'inscrire)
  // @Body() registerDto = les données d'inscription depuis le body de la requête
  @Post('register')
  @ApiOperation({ summary: 'Inscrire un nouvel user' })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  /* 
POST /auth/login - Connexion (pas protégé)
@HttpCode(HttpStatus.OK) = force le code 200 même si c'est un POST
@Body() loginDto = email et password depuis le body
Retourne un access_token qu'on utilisera dans les headers: "Authorization: Bearer <token>" */
  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ApiOperation({ summary: 'Se connecter et obtenir un jeton JWT' })
  signIn(@Body() loginDto: LoginDto) {
    return this.authService.signIn(loginDto.email, loginDto.password);
  }

  /*
ET /auth/profile - Récupère le profil du user connecté (protégé JWT)
@UseGuards(AuthGuard) = nécessite un token JWT valide
req.user = les données du token décodé (ajouté par AuthGuard) 
*/
  @UseGuards(AuthGuard)
  @Get('profile')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir le profil de l\'utilisateur actuel' })
  getProfile(@Request() req) {
    return req.user; // retourne sub, email, role du token JWT
  }
}
