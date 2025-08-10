// src/modules/users/user.schema.ts

import * as bcrypt from 'bcrypt';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  declare public _id: string; //
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true, unique: true })
  phone: number;

  @Prop({
    required: true,
    enum: ['user', 'admin'],
    default: 'user',
  })
  type: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ type: String, default: null })
  resetPasswordToken?: string;

  @Prop({ type: Date, default: null })
  resetPasswordExpiry?: Date;

  @Prop({ type: String, default: null })
  verificationToken?: string;

  @Prop({ type: Number, default: null })
  registered_on?: number;

  @Prop({ type: Number, default: 0 })
  status?: number;

  @Prop({ type: Number, default: 0 })
  is_deleted?: number;

  @Prop({ type: Number, default: null })
  last_active?: number;

  @Prop({ type: String, maxlength: 100, default: null })
  name?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
export type UserDocument = HydratedDocument<User>;

// Password hashing middleware
UserSchema.pre<UserDocument>('save', async function (next) {
  if (this.isModified('password')) {
    const saltRound = Number(process.env.SALT_ROUND) || 10;
    const salt = await bcrypt.genSalt(saltRound);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});
