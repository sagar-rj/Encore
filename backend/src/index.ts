import 'dotenv/config';
import app from './app.ts';
import { prisma } from './lib/prisma.ts';
import { assertJwtSecretConfigured } from './lib/token.ts';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a valid TCP port');
}
assertJwtSecretConfigured();

const server = app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});

const shutdown = (): void => {
    server.close(() => {
        void prisma.$disconnect();
    });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
