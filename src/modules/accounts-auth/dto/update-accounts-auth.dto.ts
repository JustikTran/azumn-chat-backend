import { PartialType } from '@nestjs/mapped-types';
import { CreateAccountsAuthDto } from './create-accounts-auth.dto';

export class UpdateAccountsAuthDto extends PartialType(CreateAccountsAuthDto) {}
