import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from 'src/modules/users/users.module';
import { AccountsAuthModule } from 'src/modules/accounts-auth/accounts-auth.module';
import { ConversationsModule } from 'src/modules/conversations/conversations.module';
import { ConversationMembersModule } from 'src/modules/conversation-members/conversation-members.module';
import { MessagesModule } from 'src/modules/messages/messages.module';
import { ReactionsModule } from 'src/modules/reactions/reactions.module';
import { ReactionsMessageModule } from 'src/modules/reactions-message/reactions-message.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env', '.env.development.local'],
    }),
    MongooseModule.forRoot(process.env.MONGODB_URL!),
    UsersModule,
    AccountsAuthModule,
    ConversationsModule,
    ConversationMembersModule,
    MessagesModule,
    ReactionsModule,
    ReactionsMessageModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
