import { Seeder } from '.';
import { PrismaClient, User } from '../generated/prisma/client';
import { UserCreateInput } from '../generated/prisma/models';

const data: UserCreateInput[] = [
  {
    email: 'test@mail.com',
    name: 'Eugene',
  },
];

async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({ data, skipDuplicates: true });
  const users = await prisma.user.findMany();
  return users;
}


export const userSeeder: Seeder<User[]> = {
  name: 'user',
  fn: seedUsers,
}