import 'dotenv/config';
import { prisma } from '../lib/prisma.ts';

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
if (!email) throw new Error('Set ADMIN_EMAIL to the registered account to promote');

try {
    const existing = await prisma.user.findUnique({
        where: { email },
        select: { id: true, email: true },
    });

    if (!existing) {
        console.error(
            `No registered account found for ${email}. Register this email first, then run the promotion command again.`,
        );
        process.exitCode = 1;
    } else {
        const user = await prisma.user.update({
            where: { email },
            data: { role: 'ADMIN' },
            select: { id: true, email: true, role: true },
        });
        console.log(`Promoted ${user.email} (${user.id}) to ${user.role}. Log in again to get an admin token.`);
    }
} finally {
    await prisma.$disconnect();
}
