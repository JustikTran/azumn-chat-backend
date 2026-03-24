import { Test, TestingModule } from '@nestjs/testing';
import { ReactionsMessageController } from './reactions-message.controller';
import { ReactionsMessageService } from './reactions-message.service';

describe('ReactionsMessageController', () => {
  let controller: ReactionsMessageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReactionsMessageController],
      providers: [ReactionsMessageService],
    }).compile();

    controller = module.get<ReactionsMessageController>(ReactionsMessageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
