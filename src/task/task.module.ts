// Module pour les taches
// Déclare le controller, service et enregistre le schema Mongoose
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { Task, TaskSchema } from './task.schema';

@Module({
  imports: [
    // forFeature = enregistre le schema Task dans Mongoose/ ça permet d'utiliser @InjectModel(Task.name) dans TaskService
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
  ],
  controllers: [TaskController], // routes pour les taches
  providers: [TaskService], // service pour gérer les taches
  exports: [TaskService], // exporte TaskService si besoin ailleurs
})
export class TaskModule {}
