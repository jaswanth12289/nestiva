import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Nestiva database seed...');

  // 1. Roles & Permissions
  const userRole = await prisma.role.upsert({
    where: { name: 'USER' },
    update: {},
    create: { name: 'USER', description: 'Standard Relocation User' },
  });

  const hrRole = await prisma.role.upsert({
    where: { name: 'COMPANY_HR' },
    update: {},
    create: { name: 'COMPANY_HR', description: 'Company Recruiter / HR' },
  });

  const ownerRole = await prisma.role.upsert({
    where: { name: 'PROPERTY_OWNER' },
    update: {},
    create: { name: 'PROPERTY_OWNER', description: 'PG / Hostel / Property Owner' },
  });

  // 2. States & Cities
  const ts = await prisma.state.upsert({
    where: { code: 'TS' },
    update: {},
    create: { name: 'Telangana', code: 'TS' },
  });

  const ka = await prisma.state.upsert({
    where: { code: 'KA' },
    update: {},
    create: { name: 'Karnataka', code: 'KA' },
  });

  const mh = await prisma.state.upsert({
    where: { code: 'MH' },
    update: {},
    create: { name: 'Maharashtra', code: 'MH' },
  });

  const hr = await prisma.state.upsert({
    where: { code: 'HR' },
    update: {},
    create: { name: 'Haryana', code: 'HR' },
  });

  const hyd = await prisma.city.upsert({
    where: { name_stateId: { name: 'Hyderabad', stateId: ts.id } },
    update: {},
    create: {
      name: 'Hyderabad',
      stateId: ts.id,
      popularArea: 'HITEC City',
      imageUrl: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80',
      costIndex: 1.0,
    },
  });

  const blr = await prisma.city.upsert({
    where: { name_stateId: { name: 'Bengaluru', stateId: ka.id } },
    update: {},
    create: {
      name: 'Bengaluru',
      stateId: ka.id,
      popularArea: 'Koramangala',
      imageUrl: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      costIndex: 1.25,
    },
  });

  const pune = await prisma.city.upsert({
    where: { name_stateId: { name: 'Pune', stateId: mh.id } },
    update: {},
    create: {
      name: 'Pune',
      stateId: mh.id,
      popularArea: 'Viman Nagar',
      imageUrl: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=800&q=80',
      costIndex: 0.9,
    },
  });

  const ggn = await prisma.city.upsert({
    where: { name_stateId: { name: 'Gurugram', stateId: hr.id } },
    update: {},
    create: {
      name: 'Gurugram',
      stateId: hr.id,
      popularArea: 'Cyber City',
      imageUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80',
      costIndex: 1.3,
    },
  });

  // 3. Tech Companies
  const msft = await prisma.company.create({
    data: {
      name: 'Microsoft',
      cityId: hyd.id,
      locality: 'HITEC City',
      address: 'Building 3, ISB Rd, Financial District, Gachibowli',
      website: 'https://careers.microsoft.com',
      latitude: 17.4401,
      longitude: 78.3489,
    },
  });

  const goog = await prisma.company.create({
    data: {
      name: 'Google',
      cityId: blr.id,
      locality: 'Outer Ring Road',
      address: 'Bagmane Constellation Business Park, Doddanekkundi',
      website: 'https://careers.google.com',
      latitude: 12.9698,
      longitude: 77.6997,
    },
  });

  // 4. Jobs
  await prisma.job.createMany({
    data: [
      {
        title: 'Senior Frontend Engineer (React/Next.js)',
        companyId: msft.id,
        city: 'Hyderabad',
        locality: 'HITEC City',
        salaryMin: 2400000,
        salaryMax: 3600000,
        type: 'FULL_TIME',
        experience: 'MID_SENIOR',
        description: 'Build core cloud experiences using React 19, TypeScript, and modern state architectures.',
        applyUrl: 'https://careers.microsoft.com',
      },
      {
        title: 'Software Development Engineer II (Backend)',
        companyId: goog.id,
        city: 'Bengaluru',
        locality: 'Outer Ring Road',
        salaryMin: 2800000,
        salaryMax: 4200000,
        type: 'HYBRID',
        experience: 'MID_SENIOR',
        description: 'Design distributed storage systems and high-throughput real-time APIs.',
        applyUrl: 'https://careers.google.com',
      },
    ],
  });

  // 5. Amenities
  const wifi = await prisma.amenity.upsert({
    where: { name: 'High-speed WiFi' },
    update: {},
    create: { name: 'High-speed WiFi', icon: 'Wifi' },
  });

  const ac = await prisma.amenity.upsert({
    where: { name: 'Air Conditioning' },
    update: {},
    create: { name: 'Air Conditioning', icon: 'Wind' },
  });

  const meals = await prisma.amenity.upsert({
    where: { name: '3x Daily Meals' },
    update: {},
    create: { name: '3x Daily Meals', icon: 'Utensils' },
  });

  // 6. Luxury Properties
  const prop1 = await prisma.property.create({
    data: {
      title: 'The Neo Sanctuary Co-Living',
      type: 'COLIVING',
      gender: 'ANY',
      price: 14500,
      deposit: 29000,
      cityId: hyd.id,
      locality: 'Gachibowli',
      address: 'Plot 88, Financial District, Gachibowli, Hyderabad',
      rating: 4.9,
      reviewsCount: 88,
      latitude: 17.4385,
      longitude: 78.3421,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', caption: 'Co-Living Living Room' },
        ],
      },
      amenities: {
        create: [
          { amenityId: wifi.id },
          { amenityId: ac.id },
          { amenityId: meals.id },
        ],
      },
    },
  });

  console.log('✅ Nestiva database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
