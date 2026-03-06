import { UserStatus } from "src/generated/prisma/enums";

 export interface CurrentUser {
  id: string;
  email: string;
  role: string;
  personne: string;
  user: string;
  status : UserStatus
  permissions: string[];
}