import { Injectable } from '@nestjs/common';
import { CreateAccountsAuthDto } from './dto/create-accounts-auth.dto';
import { UpdateAccountsAuthDto } from './dto/update-accounts-auth.dto';

@Injectable()
export class AccountsAuthService {
  create(createAccountsAuthDto: CreateAccountsAuthDto) {
    return 'This action adds a new accountsAuth';
  }

  findAll() {
    return `This action returns all accountsAuth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} accountsAuth`;
  }

  update(id: number, updateAccountsAuthDto: UpdateAccountsAuthDto) {
    return `This action updates a #${id} accountsAuth`;
  }

  remove(id: number) {
    return `This action removes a #${id} accountsAuth`;
  }
}
