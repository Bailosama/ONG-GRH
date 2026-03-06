import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';



const prisma = new PrismaService();


async function main() {
  console.log('🌱 Démarrage du seeding des rôles et permissions...');

  // 1. Créer toutes les permissions
  const permissionsData = [
    // 1. Gestion des Utilisateurs et Accès
    { name: 'users:create', description: 'Créer un nouvel utilisateur' },
    { name: 'users:read', description: 'Voir la liste des utilisateurs' },
    { name: 'users:update', description: 'Modifier un utilisateur' },
    { name: 'users:delete', description: 'Supprimer un utilisateur' },
    { name: 'roles:manage', description: 'Gérer les rôles et permissions' },

    // 2. Gestion du Personnel (Employés)
    { name: 'employees:create', description: 'Créer un employé' },
    {
      name: 'employees:read_all',
      description: 'Voir les fiches de tous les employés',
    },
    {
      name: 'employees:read_own',
      description: 'Voir sa propre fiche employé',
    },
    {
      name: 'employees:update_all',
      description: 'Modifier les informations de tous les employés',
    },
    {
      name: 'employees:update_own',
      description: 'Modifier ses propres informations employé',
    },
    { name: 'employees:delete', description: "Supprimer un dossier d'employé" },

    // 3. Gestion des Contrats et Salaires
    { name: 'contracts:create', description: 'Créer un contrat' },
    {
      name: 'contracts:read_all',
      description: 'Voir tous les contrats et salaires',
    },
    {
      name: 'contracts:read_own',
      description: 'Voir ses propres contrats et fiches de paie',
    },
    { name: 'contracts:update', description: 'Modifier un contrat' },
    { name: 'contracts:delete', description: 'Supprimer un contrat' },

    // 4. Gestion des Congés et Absences
    { name: 'leaves:request', description: 'Soumettre une demande de congé' },
    {
      name: 'leaves:read_all',
      description: 'Voir les demandes de congé de tous les employés',
    },
    {
      name: 'leaves:read_own',
      description: 'Voir ses propres demandes de congé',
    },
    {
      name: 'leaves:approve',
      description: 'Approuver ou refuser une demande de congé',
    },
    { name: 'leaves:delete', description: 'Annuler une demande de congé' },

    // 5. Gestion des Projets et Domaines d'Activité
    { name: 'projects:create', description: 'Créer un projet' },
    { name: 'projects:read', description: 'Voir la liste des projets' },
    { name: 'projects:update', description: 'Modifier un projet' },
    { name: 'projects:delete', description: 'Supprimer un projet' },
    {
      name: 'projects:assign',
      description: 'Affecter des employés à un projet',
    },
    {
      name: 'domains:manage',
      description: "Gérer les domaines d'activité",
    },

    // 6. Compétences et Formations
    {
      name: 'skills:manage',
      description: 'Gérer le référentiel des compétences',
    },
    {
      name: 'trainings:manage',
      description: 'Gérer le catalogue des formations',
    },
    {
      name: 'trainings:assign',
      description: 'Affecter des employés à une formation',
    },
    {
      name: 'trainings:read',
      description: 'Consulter ses formations ou le catalogue',
    },

    // 7. Rapports et Statistiques
    {
      name: 'reports:view',
      description: 'Consulter les rapports et tableaux de bord',
    },
  ];

  await prisma.permission.createMany({
    data: permissionsData,
    skipDuplicates: true,
  });
  console.log(`✅ Permissions créées/mises à jour (${permissionsData.length})`);

  // 2. Créer les rôles de base
  const rolesData = [
    {
      name: 'ADMIN',
      description: "Administrateur système (tous les droits)",
    },
    {
      name: 'HR_MANAGER',
      description: 'Responsable RH (gestion RH avancée)',
    },
    {
      name: 'EMPLOYEE',
      description: 'Employé standard',
    },
  ];

  await prisma.role.createMany({
    data: rolesData,
    skipDuplicates: true,
  });
  console.log(`✅ Rôles créés/mis à jour (${rolesData.length})`);

  // 3. Associer les permissions aux rôles
  const allPermissions = await prisma.permission.findMany();
  const roles = await prisma.role.findMany();

  const permByName = Object.fromEntries(
    allPermissions.map((p) => [p.name, p.id]),
  );

  const roleByName = Object.fromEntries(roles.map((r) => [r.name, r.id]));

  // ADMIN : toutes les permissions
  const adminRoleId = roleByName['ADMIN'];
  const adminRolePermissions = allPermissions.map((p) => ({
    roleId: adminRoleId,
    permissionId: p.id,
  }));

  // HR_MANAGER : permissions étendues RH / projets / rapports
  const hrRoleId = roleByName['HR_MANAGER'];
  const hrPermissionNames = [
    'users:read',
    'employees:create',
    'employees:read_all',
    'employees:update_all',
    'contracts:create',
    'contracts:read_all',
    'contracts:update',
    'leaves:read_all',
    'leaves:approve',
    'projects:create',
    'projects:read',
    'projects:update',
    'projects:assign',
    'domains:manage',
    'skills:manage',
    'trainings:manage',
    'trainings:assign',
    'reports:view',
  ];

  const hrRolePermissions = hrPermissionNames
    .filter((name) => permByName[name])
    .map((name) => ({
      roleId: hrRoleId,
      permissionId: permByName[name],
    }));

  // EMPLOYEE : permissions personnelles
  const employeeRoleId = roleByName['EMPLOYEE'];
  const employeePermissionNames = [
    'employees:read_own',
    'employees:update_own',
    'contracts:read_own',
    'leaves:request',
    'leaves:read_own',
    'projects:read',
    'trainings:read',
  ];

  const employeeRolePermissions = employeePermissionNames
    .filter((name) => permByName[name])
    .map((name) => ({
      roleId: employeeRoleId,
      permissionId: permByName[name],
    }));

  const rolePermissionsData = [
    ...adminRolePermissions,
    ...hrRolePermissions,
    ...employeeRolePermissions,
  ];

  await prisma.rolePermission.createMany({
    data: rolePermissionsData,
    skipDuplicates: true,
  });
  console.log(
    `✅ Associations rôle/permission créées/mises à jour (${rolePermissionsData.length})`,
  );

  // 4. Créer un utilisateur admin par défaut (si aucun n'existe)
  const existingAdminUser = await prisma.user.findFirst({
    where: { email: 'admin@example.com' },
  });

  if (!existingAdminUser) {
    const hashedPassword = await bcrypt.hash('Admin@123', 10);

    await prisma.user.create({
      data: {
        email: 'admin@example.com',
        password: hashedPassword,
        roleId: adminRoleId,
      },
    });

    console.log(
      '✅ Utilisateur admin créé : email=admin@example.com, mot de passe=Admin@123',
    );
  } else {
    console.log('ℹ️ Utilisateur admin déjà existant, pas de recréation.');
  }

  console.log('🌱 Seeding terminé.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

