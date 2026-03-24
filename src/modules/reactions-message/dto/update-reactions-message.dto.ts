import { PartialType } from '@nestjs/mapped-types';
import { CreateReactionsMessageDto } from './create-reactions-message.dto';

export class UpdateReactionsMessageDto extends PartialType(CreateReactionsMessageDto) {}
