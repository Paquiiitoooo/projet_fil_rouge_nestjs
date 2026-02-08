import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

// CanActivate = interface NestJS, si ça retourne true la route est accessible, sinon elle est bloquée
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {} // JwtService = service pour vérifier la validité destokens

  /*Vérifie que le token JWT est valide
   context = le contexte de la requête (route, params, etc)
   ExecutionContext = permet d'accéder à la requête HTTP
  */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest(); // récupère la requête Express
    const token = this.extractTokenFromHeader(request); // extrait le token du header

    if (!token) {
      throw new UnauthorizedException(); // 401 si pas de token
    }

    try {
      /* verifyAsync = vérifie que le token est valide et pas expiré
       payload = les données décodées du token (sub: userId, email, role, etc)
      */
      const payload = await this.jwtService.verifyAsync(token);
      request['user'] = payload; // on ajoute le payload dans req.user pour l'utiliser dans les controllers
    } catch {
      throw new UnauthorizedException(); // 401 si token invalide ou expiré
    }

    return true; // si tout est ok, on autorise l'accès à la route
  }

  /* Extrait le token depuis le header Authorization
   split(' ') = découpe la string en tableau ["Bearer", "<token>"]
   ?? [] = si authorization est undefined, on retourne un tableau vide
  */
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined; // on retourne le token seulement si c'est bien "Bearer"
  }
}
