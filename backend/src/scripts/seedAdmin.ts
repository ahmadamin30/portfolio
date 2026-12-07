import dotenv from 'dotenv';
dotenv.config();

import prisma from '../config/db';
import { hashPassword } from '../utils/password';

async function seedAdmin(): Promise<void> {
  const email = (process.env.ADMIN_EMAIL || 'ahmadalamin204@gmail.com').trim().toLowerCase();
  const name = 'Ahmad Alamin';
  const rawPassword = process.env.ADMIN_PASSWORD || 'ahmad12345';

  try {
    const hashedPassword = await hashPassword(rawPassword);

    const existingByEmail = await prisma.admin.findUnique({
      where: { email },
    });

    if (existingByEmail) {
      const updated = await prisma.admin.update({
        where: { id: existingByEmail.id },
        data: {
          password: hashedPassword,
          name,
        },
      });
      await prisma.admin.deleteMany({
        where: { id: { not: existingByEmail.id } },
      });
      console.log(`✅ Admin account (${email}) updated successfully!`);
      console.log(`👤 Name:     ${updated.name}`);
      console.log(`📧 Email:    ${updated.email}`);
      console.log(`🔑 Password: ${rawPassword}`);
      process.exit(0);
    }

    const firstExistingAdmin = await prisma.admin.findFirst({
      orderBy: { id: 'asc' },
    });

    if (firstExistingAdmin) {
      const updated = await prisma.admin.update({
        where: { id: firstExistingAdmin.id },
        data: {
          email,
          name,
          password: hashedPassword,
        },
      });
      await prisma.admin.deleteMany({
        where: { id: { not: firstExistingAdmin.id } },
      });
      console.log(`✅ Admin email migrated from ${firstExistingAdmin.email} to ${updated.email}!`);
      console.log(`👤 Name:     ${updated.name}`);
      console.log(`📧 Email:    ${updated.email}`);
      console.log(`🔑 Password: ${rawPassword}`);
      process.exit(0);
    }

    const admin = await prisma.admin.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    console.log('✅ Admin account seeded successfully!');
    console.log(`👤 Name:     ${admin.name}`);
    console.log(`📧 Email:    ${admin.email}`);
    console.log(`🔑 Password: ${rawPassword}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during admin seeding:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

void seedAdmin();
