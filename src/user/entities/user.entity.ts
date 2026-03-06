export class User {
  id: string;
  email: string;
  password: string;
  roleId: string;
  personneId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
