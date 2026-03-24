import { Module } from '@nestjs/common';
import { ConversationMembersService } from './conversation-members.service';
import { ConversationMembersController } from './conversation-members.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ConversationMember, ConversationMemberSchema } from 'src/modules/conversation-members/schemas/conversation-member.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ConversationMember.name, schema: ConversationMemberSchema }])
  ],
  controllers: [ConversationMembersController],
  providers: [ConversationMembersService],
})
export class ConversationMembersModule { }
