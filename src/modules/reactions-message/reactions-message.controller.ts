import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReactionsMessageService } from './reactions-message.service';
import { CreateReactionsMessageDto } from './dto/create-reactions-message.dto';
import { UpdateReactionsMessageDto } from './dto/update-reactions-message.dto';

@Controller('reactions-message')
export class ReactionsMessageController {
  constructor(private readonly reactionsMessageService: ReactionsMessageService) {}

  @Post()
  create(@Body() createReactionsMessageDto: CreateReactionsMessageDto) {
    return this.reactionsMessageService.create(createReactionsMessageDto);
  }

  @Get()
  findAll() {
    return this.reactionsMessageService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reactionsMessageService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReactionsMessageDto: UpdateReactionsMessageDto) {
    return this.reactionsMessageService.update(+id, updateReactionsMessageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reactionsMessageService.remove(+id);
  }
}
