import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { PersonneModule } from './personne/personne.module';
import { ContratModule } from './contrat/contrat.module';
import { CongeModule } from './conge/conge.module';
import { AbsenceModule } from './absence/absence.module';
import { CompetenceModule } from './competence/competence.module';
import { FormationModule } from './formation/formation.module';
import { ProjetModule } from './projet/projet.module';
import { AffectationModule } from './affectation/affectation.module';
import { DomaineActiviteModule } from './domaine-activite/domaine-activite.module';

@Module({

  imports: [PrismaModule, AuthModule, UserModule, RoleModule, PermissionModule, PersonneModule, ContratModule, CongeModule, AbsenceModule, CompetenceModule, FormationModule, ProjetModule, AffectationModule, DomaineActiviteModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
