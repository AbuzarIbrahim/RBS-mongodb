import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export enum RoleType {
  SUPERADMIN = 'superadmin',
  ADMIN = 'admin',
  TUTOR = 'tutor',
  INSTITUTE = 'institute',
  STUDENT = 'student',
  SEO = 'seo',
  STAFF = 'staff',
  USER = 'user',
}

@Schema({ timestamps: true })
export class Role extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: false, enum: RoleType, default: null })
  type: RoleType;
}

export const RoleSchema = SchemaFactory.createForClass(Role);
export type RoleDocument = HydratedDocument<Role>;
