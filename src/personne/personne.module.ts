import { Module } from '@nestjs/common';
import { PersonneService } from './personne.service';
import { PersonneController } from './personne.controller';

@Module({
  controllers: [PersonneController],
  providers: [PersonneService],
})
export class PersonneModule {}
