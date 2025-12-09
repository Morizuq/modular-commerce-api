import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const roles = ['admin', 'user'];

  for (const role of roles) {
    await prisma.roles.upsert({
      where: { name: role },
      update: {},
      create: { name: role },
    });
  }

  console.log('Roles seeded');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
