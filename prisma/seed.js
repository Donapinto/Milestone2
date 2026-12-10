import { PrismaClient } from '@prisma/client';
import { equipment, requests } from '../src/lib/seed';
const prisma = new PrismaClient();
async function main() {
    await prisma.booking.deleteMany();
    await prisma.request.deleteMany();
    await prisma.availability.deleteMany();
    await prisma.equipment.deleteMany();
    await prisma.user.deleteMany();
    for (let i = 0; i < 15; i++) {
        const e = equipment[i];
        await prisma.user.create({ data: { id: e.providerId, name: e.providerName, phone: `98${String(i).padStart(8, '0')}`, role: 'provider', village: e.villages[0], taluka: e.taluka } });
        await prisma.equipment.create({ data: { id: e.id, providerId: e.providerId, type: e.type, capacity: e.capacity, rateUnit: e.rateUnit, rateAmount: e.rateAmount, villages: e.villages.join(',') } });
    }
    for (let i = 0; i < 30; i++) {
        const r = requests[i];
        await prisma.user.upsert({ where: { phone: `97${String(i).padStart(8, '0')}` }, update: {}, create: { id: r.farmerId, name: r.farmerName, phone: `97${String(i).padStart(8, '0')}`, role: 'farmer', village: r.village, taluka: r.taluka } });
        await prisma.request.create({ data: { id: r.id, farmerId: r.farmerId, serviceType: r.serviceType, crop: r.crop, areaAcres: r.areaAcres, village: r.village, startDate: r.startDate, endDate: r.endDate, status: r.status } });
    }
}
main().then(() => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
