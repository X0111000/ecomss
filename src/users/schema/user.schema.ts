// src/users/schemas/user.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from 'src/auth/role.enum';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true }) // Adds createdAt and updatedAt automatically
export class User {


  
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  age: number;

  @Prop()
  password: string;

  @Prop({ default: 'user' })
  role: Role;
}

// Generate the Mongoose Schema object from the class
export const UserSchema = SchemaFactory.createForClass(User);