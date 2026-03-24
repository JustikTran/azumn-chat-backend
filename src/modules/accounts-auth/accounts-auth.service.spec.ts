import { Test, TestingModule } from '@nestjs/testing';
import { AccountsAuthService } from './accounts-auth.service';

describe('AccountsAuthService', () => {
  let service: AccountsAuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AccountsAuthService],
    }).compile();

    service = module.get<AccountsAuthService>(AccountsAuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
