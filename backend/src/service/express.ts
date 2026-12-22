import express, { json } from 'express';
import cors, { CorsOptions } from 'cors';
import compression from 'compression';

export const app = express();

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
