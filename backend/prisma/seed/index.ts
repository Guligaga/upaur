import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import { userSeeder } from './users.seed';

export type Seeder<T> = {
  name: string;
  fn: (client: PrismaClient, ...payload: any) => Promise<T>;
  deps?: string[];
};

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const seeders = [
  userSeeder
];

async function runSeeders(seeders: Seeder<unknown>[], client: PrismaClient) {
  const pending = [...seeders];
  const completed = new Map<string, unknown>();

  while (pending.length > 0) {
    let executedInRound = 0;

    for (let i = 0; i < pending.length; ) {
      const seeder = pending[i];
      const deps = seeder.deps ?? [];

      const missingDeps = deps.filter((dep) => !seeders.some((s) => s.name === dep));
      if (missingDeps.length > 0) {
        throw new Error(
          `Seeder "${seeder.name}" has unknown dependencies: ${missingDeps.join(', ')}`
        );
      }

      const isReady = deps.every((dep) => completed.has(dep));
      if (!isReady) {
        i += 1;
        continue;
      }

      const depsPayload = deps.map((dep) => completed.get(dep));
      console.log(`→ Running seeder: ${seeder.name}`);
      const result = await seeder.fn(client, ...depsPayload);
      completed.set(seeder.name, result);

      pending.splice(i, 1);
      executedInRound += 1;
    }

    if (executedInRound === 0) {
      const blocked = pending.map((seeder) => {
        const unresolvedDeps = (seeder.deps ?? []).filter((dep) => !completed.has(dep));
        return `${seeder.name} (waiting for: ${unresolvedDeps.join(', ') || 'none'})`;
      });

      throw new Error(
        `Cannot resolve seeder dependencies (possible cycle): ${blocked.join('; ')}`
      );
    }
  }
}

async function main() {
  console.log('🌱 Seeding...');
  await runSeeders(seeders, prisma);

  console.log('✅ Seeding finished');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });