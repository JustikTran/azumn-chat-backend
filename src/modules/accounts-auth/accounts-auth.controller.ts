import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AccountsAuthService } from './accounts-auth.service';
import { CreateAccountsAuthDto } from './dto/create-accounts-auth.dto';
import { UpdateAccountsAuthDto } from './dto/update-accounts-auth.dto';

@Controller('accounts-auth')
export class AccountsAuthController {
  constructor(private readonly accountsAuthService: AccountsAuthService) {}

  @Post()
  create(@Body() createAccountsAuthDto: CreateAccountsAuthDto) {
    return this.accountsAuthService.create(createAccountsAuthDto);
  }

  @Get()
  findAll() {
    return this.accountsAuthService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accountsAuthService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAccountsAuthDto: UpdateAccountsAuthDto) {
    return this.accountsAuthService.update(+id, updateAccountsAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.accountsAuthService.remove(+id);
  }
}
