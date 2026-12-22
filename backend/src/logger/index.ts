import pino from 'pino';

import config from 'src/config';

const isDevelopment = config.env !== 'production';

const log = pino({
    level: 'info',

    base: {
        service: 'travel-booking-api',
        environment: config.env,
        pid: false,
    },

    timestamp: pino.stdTimeFunctions.isoTime,

    redact: {
        paths: [
            'password',
            'token',
            'accessToken',
            'refreshToken',
            'req.headers.authorization',
            'req.headers.cookie',
        ],
        censor: '[REDACTED]',
    },

    ...(isDevelopment && {
        transport: {
            target: 'pino-pretty',
            options: {
                colorize: true,
                translateTime: 'SYS:standard',
                ignore: 'pid,hostname',
            },
        },
    }),
});

export default log;
