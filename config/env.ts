import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    BASE_URL: process.env.BASE_URL || '',
    EMAIL: process.env.EMAIL || '',
    PASSWORD: process.env.PASSWORD || '',

    INVALID_EMAIL: process.env.INVALID_EMAIL || '',
    INVALID_PASSWORD: process.env.INVALID_PASSWORD || '',

    WAIT: Number(process.env.WAIT || 5000),
};

if (!ENV.BASE_URL) {
    throw new Error('BASE_URL is missing in .env');

}

if (!ENV.EMAIL) {
    throw new Error('EMAIL is missing in .env');
}

if (!ENV.PASSWORD) {
    throw new Error('PASSWORD is missing in .env');
}