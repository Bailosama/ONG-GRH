import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TypePersonnel } from 'src/generated/prisma/client';

export class SearchPersonneDto {
  @IsOptional()
  @IsString()
  nom?: string;

  @IsOptional()
  @IsString()
  prenom?: string;

  @IsOptional()
  @IsEnum(TypePersonnel)
  typePersonnel?: TypePersonnel;
}

