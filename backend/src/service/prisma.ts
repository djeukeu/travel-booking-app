import { PrismaPg } from '@prisma/adapter-pg';

import log from 'src/logger';
import config from 'src/config';

import { PrismaClient } from 'src/generated/prisma/client';

const adapter = new PrismaPg({
    connectionString: config.db_url,
});

export class Prisma {
    private static prisma = new PrismaClient({ adapter });

    static async start() {
        try {
            await Prisma.prisma.$connect();
            log.info(`🛠️ ${config.app_name} db connected!`);
        } catch (err) {
            log.error(err);
            throw err;
        }
    }

    static async health() {
        try {
            await Prisma.prisma.$queryRaw`SELECT 1`;
            log.info(`🛠️ ${config.app_name} db healthy!`);
        } catch (err) {
            log.error(err);
            throw err;
        }
    }

    static context(): PrismaClient {
        return Prisma.prisma;
    }
}
