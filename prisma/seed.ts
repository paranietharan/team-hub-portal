import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Seed data if there is no data
  const existingUserCount = await prisma.user.count();
  if (existingUserCount > 0) {
    console.log('Skipping seed: users already exist.');
    return;
  }

  // Create demo users
  const adminPasswordHash = await bcrypt.hash('password123', 10);
  const memberPasswordHash = await bcrypt.hash('password123', 10);

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@teamhub.com',
      name: 'Alex Rivera (Admin)',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
    },
  });

  const memberUser = await prisma.user.create({
    data: {
      email: 'jane@teamhub.com',
      name: 'Jane Chen (Product)',
      passwordHash: memberPasswordHash,
      role: 'MEMBER',
    },
  });

  console.log('Created users: admin@teamhub.com, jane@teamhub.com');

  // Create sample announcements
  await prisma.announcement.createMany({
    data: [
      {
        title: 'Team Hub Portal V1 Launch!',
        content: 'Welcome to our new team home base. Check out announcements, stay synced on team updates, and share news with the department.',
        category: 'GENERAL',
        isPinned: true,
        authorId: adminUser.id,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      },
      {
        title: 'Q3 Engineering Architecture Review',
        content: 'We will be conducting our quarterly architecture review this Thursday at 2:00 PM EST. Please submit design proposals to the channel before Wednesday.',
        category: 'ENGINEERING',
        isPinned: true,
        authorId: adminUser.id,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
      },
      {
        title: 'Welcome New Teammates!',
        content: 'Join us in welcoming standard onboarding cohorts for this month! Say hi in the general channel or catch them over virtual coffee.',
        category: 'HR',
        isPinned: false,
        authorId: memberUser.id,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      },
      {
        title: 'Updated Brand System & Component Specs',
        content: 'The new UI design tokens and component specifications are live in Figma. All new feature components should reference the updated palette.',
        category: 'PRODUCT',
        isPinned: false,
        authorId: memberUser.id,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1), // 1 hour ago
      },
    ],
  });

  console.log('Seeded initial announcements.');
  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
