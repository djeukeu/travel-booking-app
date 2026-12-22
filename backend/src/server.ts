import { ApolloServer } from '@apollo/server';
import { createServer } from 'http';
import { expressMiddleware } from '@as-integrations/express5';

import config from 'src/config';
import schema from './schema';
import { app } from './service/express';
import { databaseHealthcheck, serverHealth } from './routes/healthcheck';
import log from './logger';
import { Prisma } from './service/prisma';

const server = async () => {
    const httpServer = createServer(app);

    await Prisma.start();

    const apolloServer = new ApolloServer({
        schema,
        introspection: config.env !== 'production',
        csrfPrevention: false,
        cache: 'bounded',
        logger: log,
    });

    await apolloServer.start();

    app.get('/health', serverHealth);
    app.get('/db-health', databaseHealthcheck);

    app.use(
        '/graphql',
        expressMiddleware(apolloServer, {
            context: async ({ req = app.request }) => ({
                req,
            }),
        })
    );

    new Promise<void>((resolve) =>
        httpServer.listen({ port: config.port }, resolve)
    )
        .then(() => {
            log.info(
                `🚀 ${config.app_name} Service running on port: ${config.port}`
            );
        })
        .catch((err) => {
            log.error(err);
        });
};

server();
