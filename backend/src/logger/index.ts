import pino from 'pino';

import config from 'src/config';

const isDevelopment = config.env === 'development';

const log = pino({
    level: config.log_level,

    base: {
        service: 'travel-booking-api',
        environment: config.env,
    },

    timestamp: pino.stdTimeFunctions.isoTime,

    redact: {
        paths: [
            'password',
            '*.password',
            'token',
            '*.token',
            'accessToken',
            '*.accessToken',
            'refreshToken',
            '*.refreshToken',
            'req.headers.authorization',
            'req.headers.cookie',
            'res.headers["set-cookie"]',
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
