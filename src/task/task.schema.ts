// Schema Mongoose pour la collection "tasks" dans MongoDB
// @Schema = définit la structure d'un document dans MongoDB
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type TaskDocument = HydratedDocument<Task>; // type TypeScript pour un document Task
export type TaskStatus = 'todo' | 'in_progress' | 'done'; // type pour le status

// @Schema({ timestamps: true }) = ajoute automatiquement createdAt et updatedAt
@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true }) // champ obligatoire dans MongoDB
  title: string;

  @Prop() // champ optionnel
  description?: string;

  // enum = seulement ces 3 valeurs possibles, default = 'todo' si pas spécifié
  @Prop({ required: true, enum: ['todo', 'in_progress', 'done'], default: 'todo' })
  status: TaskStatus;

  /* Types.ObjectId = référence vers un autre document (User)
   ref: 'User' = référence vers la collection "users"
   required: true = obligatoire, c'est l'id du user qui possède la tache
  */
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: Types.ObjectId;

  @Prop() // date optionnelle
  dueDate?: Date;
}

// SchemaFactory = crée le schema Mongoose à partir de la classe
export const TaskSchema = SchemaFactory.createForClass(Task);
