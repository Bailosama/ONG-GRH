import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Email invalide' })
  @IsNotEmpty({ message: 'Email requis' })
  email: string;

  @IsString({ message: 'Le mot de passe doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Mot de passe requis' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  password: string;

  @IsString({ message: 'Le rôle doit être un identifiant valide' })
  @IsNotEmpty({ message: 'Rôle requis' })
  roleId: string;

  @IsOptional()
  @IsString({ message: 'personneId doit être un identifiant valide' })
  personneId?: string;
}
