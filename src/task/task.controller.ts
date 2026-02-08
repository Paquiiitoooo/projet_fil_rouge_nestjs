import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dtos/request/create-task.dto';
import { UpdateTaskDto } from './dtos/request/update-task.dto';

// Controller pour les taches, toutes les routes sont protégées par JWT
// @UseGuards(AuthGuard) = toutes les routes nécessitent un token JWT valide
@ApiTags('tasks')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  /* POST /tasks - Créer une nouvelle tache (protégé JWT)
   @Request() req = la requête HTTP, contient req.user (ajouté par AuthGuard après vérif du token)
   req.user.sub = l'id de l'utilisateur qui vient du token JWT décodé
   @Body() createTaskDto = les données envoyées dans le body de la requête (title, description, etc)
  */
  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle tâche' })
  create(@Request() req, @Body() createTaskDto: CreateTaskDto) {
    return this.taskService.create(req.user.sub, createTaskDto);
  }

  // GET /tasks - Récupère toutes mes taches (protégé JWT)
  // req.user.sub = l'id du user connecté, on récupère que ses taches
  @Get()
  @ApiOperation({ summary: 'Obtenir toutes mes tâches' })
  findAll(@Request() req) {
    return this.taskService.findAllByUser(req.user.sub);
  }

  /* GET /tasks/:id - Récupère ma tache par id (protégé JWT)
   @Param('id') id = l'id de la tache dans l'URL (ex: /tasks/123)
   req.user.sub = on vérifie que la tache appartient bien au user connecté
  */
  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une tâche par ID' })
  findOne(@Request() req, @Param('id') id: string) {
    return this.taskService.findOne(id, req.user.sub);
  }

  /* PUT /tasks/:id - Modifier ma tache (protégé JWT)
   @Param('id') id = l'id de la tache à modifier
   @Body() updateTaskDto = les champs à modifier (title, status, etc) - tous optionnels
   req.user.sub = on vérifie que c'est bien sa tache avant de modifier
  */
  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour une tâche' })
  update(@Request() req, @Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.taskService.update(id, req.user.sub, updateTaskDto);
  }

  /* DELETE /tasks/:id - Supprimer ma tache (protégé JWT)
   @HttpCode(HttpStatus.NO_CONTENT) = retourne un 204 (pas de contenu) au lieu de 200
   @Param('id') id = l'id de la tache à supprimer
   req.user.sub = on vérifie que c'est bien sa tache avant de supprimer
  */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une tâche' })
  remove(@Request() req, @Param('id') id: string) {
    return this.taskService.remove(id, req.user.sub);
  }
}
