import { PartialType } from '@nestjs/swagger';
import { CreateUserOptionDto } from '../dto/create-user-options.dto';

export class UpdateUserOptionDto extends PartialType(CreateUserOptionDto) {}
