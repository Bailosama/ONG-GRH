import { Test, TestingModule } from '@nestjs/testing';
import { DomaineActiviteService } from './domaine-activite.service';

describe('DomaineActiviteService', () => {
  let service: DomaineActiviteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DomaineActiviteService],
    }).compile();

    service = module.get<DomaineActiviteService>(DomaineActiviteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
