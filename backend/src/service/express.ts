import express, { json } from 'express';
import cors, { CorsOptions } from 'cors';
import compression from 'compression';
import { randomUUID } from 'node:crypto';
import { pinoHttp } from 'pino-http';

import log from 'src/logger';

export const app = express();

app.use(
    pinoHttp({
        logger: log,
        serializers: {
            req: (req) => ({
                method: req.method,
                url: req.url?.split('?')[0],
            }),
        },
        genReqId: (_req, res) => {
            const id = randomUUID();
            res.setHeader('x-request-id', id);
            return id;
        },
        customLogLevel: (_req, res, err) => {
            if (err || res.statusCode >= 500) return 'error';
            if (res.statusCode >= 400) return 'warn';
            return 'info';
        },
        autoLogging: {
            ignore: (req) => {
                const path = req.url?.split('?')[0];
                return path === '/health' || path === '/db-health';
            },
        },
    })
);

const whitelist = ['http://localhost:3000', 'http://localhost:4000'];

const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (whitelist.indexOf(origin) !== -1) return callback(null, true);
        callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(compression());
app.use(json());
