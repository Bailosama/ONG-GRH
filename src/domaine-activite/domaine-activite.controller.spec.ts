import { Test, TestingModule } from '@nestjs/testing';
import { DomaineActiviteController } from './domaine-activite.controller';
import { DomaineActiviteService } from './domaine-activite.service';

describe('DomaineActiviteController', () => {
  let controller: DomaineActiviteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DomaineActiviteController],
      providers: [DomaineActiviteService],
    }).compile();

    controller = module.get<DomaineActiviteController>(DomaineActiviteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
