import { IsDate, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { TypePersonnel } from "src/generated/prisma/client";

export class CreatePersonneDto {
    @IsString()
    @IsNotEmpty()
    nom : string;

    @IsString()
    @IsNotEmpty()
    prenom : string;

    // Champs optionnels pour le profil de base
    @IsOptional()
    @IsDate()
    dateNaissance? : Date;

    @IsOptional()
    @IsString()
    adresse? : string;

    @IsOptional()
    @IsString()
    telephone? : string;

    // Champs obligatoires du profil de base
    @IsEmail()
    @IsNotEmpty()
    email : string;

    @IsEnum(TypePersonnel)
    @IsNotEmpty()
    typePersonnel : TypePersonnel;
}
