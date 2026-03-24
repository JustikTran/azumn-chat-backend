import { Module } from '@nestjs/common';
import { AccountsAuthService } from './accounts-auth.service';
import { AccountsAuthController } from './accounts-auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { AccountsAuth } from 'src/modules/accounts-auth/schemas/accounts-auth.schema';
import { AccountsAuthSchema } from './schemas/accounts-auth.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AccountsAuth.name, schema: AccountsAuthSchema }])
  ],
  controllers: [AccountsAuthController],
  providers: [AccountsAuthService],
})
export class AccountsAuthModule { }
