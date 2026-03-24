import { Module } from '@nestjs/common';
import { ReactionsMessageService } from './reactions-message.service';
import { ReactionsMessageController } from './reactions-message.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ReactionMessageSchema, ReactionsMessage } from 'src/modules/reactions-message/schemas/reactions-message.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ReactionsMessage.name, schema: ReactionMessageSchema }])
  ],
  controllers: [ReactionsMessageController],
  providers: [ReactionsMessageService],
})
export class ReactionsMessageModule { }
