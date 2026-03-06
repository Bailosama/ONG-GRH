export enum Permission {
  // 1. Gestion des Utilisateurs et Accès
  USERS_CREATE = 'users:create',
  USERS_READ = 'users:read',
  USERS_UPDATE = 'users:update',
  USERS_DELETE = 'users:delete',
  ROLES_MANAGE = 'roles:manage',

  // 2. Gestion du Personnel (Employés)
  EMPLOYEES_CREATE = 'employees:create',
  EMPLOYEES_READ_ALL = 'employees:read_all',
  EMPLOYEES_READ_OWN = 'employees:read_own',
  EMPLOYEES_UPDATE_ALL = 'employees:update_all',
  EMPLOYEES_UPDATE_OWN = 'employees:update_own',
  EMPLOYEES_DELETE = 'employees:delete',

  // 3. Gestion des Contrats et Salaires
  CONTRACTS_CREATE = 'contracts:create',
  CONTRACTS_READ_ALL = 'contracts:read_all',
  CONTRACTS_READ_OWN = 'contracts:read_own',
  CONTRACTS_UPDATE = 'contracts:update',
  CONTRACTS_DELETE = 'contracts:delete',

  // 4. Gestion des Congés et Absences
  LEAVES_REQUEST = 'leaves:request',
  LEAVES_READ_ALL = 'leaves:read_all',
  LEAVES_READ_OWN = 'leaves:read_own',
  LEAVES_APPROVE = 'leaves:approve',
  LEAVES_DELETE = 'leaves:delete',

  // 5. Gestion des Projets et Domaines d'Activité
  PROJECTS_CREATE = 'projects:create',
  PROJECTS_READ = 'projects:read',
  PROJECTS_UPDATE = 'projects:update',
  PROJECTS_DELETE = 'projects:delete',
  PROJECTS_ASSIGN = 'projects:assign',
  DOMAINS_MANAGE = 'domains:manage',

  // 6. Compétences et Formations
  SKILLS_MANAGE = 'skills:manage',
  TRAININGS_MANAGE = 'trainings:manage',
  TRAININGS_ASSIGN = 'trainings:assign',
  TRAININGS_READ = 'trainings:read',

  // 7. Rapports et Statistiques
  REPORTS_VIEW = 'reports:view',
}

