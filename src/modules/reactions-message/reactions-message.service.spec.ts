import { Test, TestingModule } from '@nestjs/testing';
import { ReactionsMessageService } from './reactions-message.service';

describe('ReactionsMessageService', () => {
  let service: ReactionsMessageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReactionsMessageService],
    }).compile();

    service = module.get<ReactionsMessageService>(ReactionsMessageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
