import { ApolloServer } from '@apollo/server';
import { createServer } from 'http';
import { expressMiddleware } from '@as-integrations/express5';

import config from 'src/config';
import schema from './schema';
import { app } from './service/express';
import { databaseHealthcheck, serverHealth } from './routes/healthcheck';
import log from './logger';
import { Prisma } from './service/prisma';
import { apolloLoggingPlugin } from './logger/apolloLoggingPlugin';
import { GraphQLContext } from './type/graphql';

const server = async () => {
    const httpServer = createServer(app);

    await Prisma.start();

    const apolloServer = new ApolloServer<GraphQLContext>({
        schema,
        introspection: config.env !== 'production',
        csrfPrevention: false,
        cache: 'bounded',
        logger: log,
        plugins: [apolloLoggingPlugin],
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

    await new Promise<void>((resolve, reject) => {
        httpServer.once('error', reject);
        httpServer.listen({ port: config.port }, resolve);
    });

    log.info({ port: config.port }, 'HTTP server listening');
};

server().catch((err: unknown) => {
    log.fatal({ err }, 'Server startup failed');
    process.exitCode = 1;
});
