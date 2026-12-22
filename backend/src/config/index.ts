import convict from 'convict';
import * as dotenv from 'dotenv';

dotenv.config();

const conf = convict({
    config: {
        port: { format: 'port', default: 4000, env: 'PORT' },
        env: {
            format: ['production', 'development', 'staging'],
            default: 'development',
            env: 'APP_ENV',
        },
        log_level: {
            format: [
                'fatal',
                'error',
                'warn',
                'info',
                'debug',
                'trace',
                'silent',
            ],
            default: 'info',
            env: 'LOG_LEVEL',
        },
        app_name: {
            format: 'String',
            default: 'travel-booking-service',
            env: 'APP_NAME',
        },
        db_url: {
            format: 'String',
            default: '',
            env: 'DATABASE_URL',
        },
    },
});

conf.validate({ allowed: 'strict' });

export default conf.get('config');
