import { ApolloServerPlugin } from '@apollo/server';
import { performance } from 'node:perf_hooks';

import log from '.';
import { GraphQLContext } from 'src/type/graphql';

export const apolloLoggingPlugin: ApolloServerPlugin<GraphQLContext> = {
    async requestDidStart() {
        const startedAt = performance.now();

        return {
            async willSendResponse({
                contextValue,
                errors,
                operation,
                operationName,
            }) {
                if (
                    !operation ||
                    (operation.operation !== 'query' &&
                        operation.operation !== 'mutation')
                ) {
                    return;
                }

                const fields = {
                    requestId: contextValue.req.id,
                    operationType: operation.operation,
                    operationName,
                    durationMs: Math.round(performance.now() - startedAt),
                    errorCount: errors?.length ?? 0,
                };

                if (errors?.length) {
                    log.warn(fields, 'GraphQL operation completed with errors');
                } else {
                    log.info(fields, 'GraphQL operation completed');
                }
            },
        };
    },
};
