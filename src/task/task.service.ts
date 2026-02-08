import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './task.schema';
import { CreateTaskDto } from './dtos/request/create-task.dto';
import { UpdateTaskDto } from './dtos/request/update-task.dto';

// Service pour gérer les taches dans la BDD MongoDB
// @InjectModel = injecte le modèle Mongoose pour faire des requêtes sur la collection "tasks"
@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  /* Crée une nouvelle tache pour un user
   userId = l'id du user qui crée la tache (vient de req.user.sub)
   createTaskDto = les données de la tache (title, description, status, dueDate)
   ...createTaskDto = spread operator, ça copie tous les champs du DTO
   owner: userId = on assigne le user comme propriétaire de la tache
  */
  async create(userId: string, createTaskDto: CreateTaskDto): Promise<TaskDocument> {
    const task = new this.taskModel({
      ...createTaskDto,
      owner: userId,
    });
    return task.save(); // sauvegarde dans MongoDB
  }

  // Récupère toutes les taches d'un user
  async findAllByUser(userId: string): Promise<TaskDocument[]> {
    return this.taskModel.find({ owner: userId });
  }

  // Récupère une tache par id et vérifie que c'est bien la sienne
  // task.owner.toString() !== userId = on compare l'owner de la tache avec l'id du user connecté
  async findOne(id: string, userId: string): Promise<TaskDocument> {
    const task = await this.taskModel.findById(id);

    if (!task) {
      throw new NotFoundException('Tâche non trouvée'); // 404 si la tache existe pas
    }

    if (task.owner.toString() !== userId) {
      throw new ForbiddenException('Vous ne pouvez accéder qu a vos propres tâches'); // 403 si pas le bon proprio	
    }

    return task;
  }

  /* Modifie une tache si elle appartient au user
   findByIdAndUpdate(id, updateTaskDto, { new: true }) = met à jour et retourne la version mise à jour
   { new: true } = retourne le doc après la modif, sinon ça retourne l'ancien
  */
  async update(id: string, userId: string, updateTaskDto: UpdateTaskDto): Promise<TaskDocument> {
    const task = await this.taskModel.findById(id);

    if (!task) {
      throw new NotFoundException('Tâche non trouvée');
    }

    if (task.owner.toString() !== userId) {
      throw new ForbiddenException('Vous ne pouvez modifier que vos propres tâches');
    }

    const updatedTask = await this.taskModel.findByIdAndUpdate(id, updateTaskDto, { new: true });
    return updatedTask!; // le ! dit à TypeScript qu'on est sûr que c'est pas null
  }

  // Supprime une tache si elle appartient au user
  // findByIdAndDelete(id) = supprime la tache de la BDD
  async remove(id: string, userId: string): Promise<void> {
    const task = await this.taskModel.findById(id);

    if (!task) {
      throw new NotFoundException('Tâche non trouvée');
    }

    if (task.owner.toString() !== userId) {
      throw new ForbiddenException('Vous ne pouvez supprimer que vos propres tâches');
    }

    await this.taskModel.findByIdAndDelete(id);
  }
}
