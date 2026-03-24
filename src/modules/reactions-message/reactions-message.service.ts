import { Injectable } from '@nestjs/common';
import { CreateReactionsMessageDto } from './dto/create-reactions-message.dto';
import { UpdateReactionsMessageDto } from './dto/update-reactions-message.dto';

@Injectable()
export class ReactionsMessageService {
  create(createReactionsMessageDto: CreateReactionsMessageDto) {
    return 'This action adds a new reactionsMessage';
  }

  findAll() {
    return `This action returns all reactionsMessage`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reactionsMessage`;
  }

  update(id: number, updateReactionsMessageDto: UpdateReactionsMessageDto) {
    return `This action updates a #${id} reactionsMessage`;
  }

  remove(id: number) {
    return `This action removes a #${id} reactionsMessage`;
  }
}
