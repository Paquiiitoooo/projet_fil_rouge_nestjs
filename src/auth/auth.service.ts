import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dtos/register.dto';

// Service pour gérer l'authentification (register, login, génération de tokens)
@Injectable()
export class AuthService {
  constructor(
    private userService: UserService, // service pour gérer les users dans la BDD
    private jwtService: JwtService, // service pour créer/vérifier les tokens JWT
  ) {}

  // Inscription d'un nouvel user
  // registerDto = les données d'inscription (email, password, name)
  async register(registerDto: RegisterDto) {
    // crée l'user dans la BDD (le password est hashé automatiquement)
    const user = await this.userService.create(
      registerDto.email,
      registerDto.password,
      registerDto.name,
    );

    return {
      message: 'Utilisateur inscrit avec succès',
      user: {
        id: user._id, // _id = l'id MongoDB de l'user
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  /*Connexion et génération d'un token JWT
   email, password = les identifiants de connexion
  */
  async signIn(
    email: string,
    password: string,
  ): Promise<{ access_token: string }> {
    // cherche l'user par son email
    const user = await this.userService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Identifiants invalides'); // 401 si user existe pas
    }

    // compare le password en clair avec le hash stocké dans la BDD
    const isPasswordValid = await this.userService.validatePassword(
      password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Identifiants invalides'); // 401 si mauvais password
    }

    // payload = les données qu'on met dans le token JWT
    // sub = subject, c'est l'id de l'user (standard JWT)
    const payload = { sub: user._id, email: user.email, role: user.role };

    // signAsync = crée un token JWT signé avec le secret
    // ce token contient le payload et expire après JWT_EXPIRES_IN
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
