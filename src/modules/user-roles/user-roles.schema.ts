import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class UserRole extends Document {
  declare public _id: string;
  @Prop({ type: String, required: true })
  userId: string;

  @Prop({ type: String, required: true })
  roleId: string;

  @Prop({ type: Number, required: true })
  order: number;
}

export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
