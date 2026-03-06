import { Module } from '@nestjs/common';
import { DomaineActiviteService } from './domaine-activite.service';
import { DomaineActiviteController } from './domaine-activite.controller';

@Module({
  controllers: [DomaineActiviteController],
  providers: [DomaineActiviteService],
})
export class DomaineActiviteModule {}
