import { Test, TestingModule } from '@nestjs/testing';
import { AccountsAuthController } from './accounts-auth.controller';
import { AccountsAuthService } from './accounts-auth.service';

describe('AccountsAuthController', () => {
  let controller: AccountsAuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AccountsAuthController],
      providers: [AccountsAuthService],
    }).compile();

    controller = module.get<AccountsAuthController>(AccountsAuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
