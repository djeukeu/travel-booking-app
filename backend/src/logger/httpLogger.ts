// import { randomUUID } from 'node:crypto';
// import { pinoHttp } from 'pino-http';
// import log from '.';

// export const httpLogger = pinoHttp({
//     logger: log,

//     genReqId: (req, res) => {
//         const header = req.headers['x-request-id'];
//         const id = typeof header === 'string' && header ? header : randomUUID();
//         res.setHeader('x-request-id', id);
//         return id;
//     },

//     customLogLevel: (_req, res, err) => {
//         if (err || res.statusCode >= 500) return 'error';
//         if (res.statusCode >= 400) return 'warn';
//         return 'info';
//     },

//     autoLogging: {
//         ignore: (req) => req.url === '/health',
//         // ignore: (req) => req.url === '/db-health',
//     },
// });
