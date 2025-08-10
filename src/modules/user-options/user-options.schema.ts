import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class UserOptions extends Document {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: false })
  key: string;

  @Prop({ required: false })
  value: string;
}

export const UserOptionsSchema = SchemaFactory.createForClass(UserOptions);
