import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import { barangaysData } from "../src/data/barangays";
import { destinationsData } from "../src/data/destinations";
import {
  articlesData,
  businessesData,
  communityServicesData,
  eventsData,
} from "../src/data/editorial";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Discover Quezon database...");

  // 1. Seed initial Administrator & Editor accounts if env vars are provided
  const adminEmail =
    process.env.SEED_ADMIN_EMAIL ?? "admin@discoverquezon.local";
  const adminPassword =
    process.env.SEED_ADMIN_PASSWORD ?? "ChangeMeBeforeProduction123!";
  const editorEmail =
    process.env.SEED_EDITOR_EMAIL ?? "editor@discoverquezon.local";
  const editorPassword =
    process.env.SEED_EDITOR_PASSWORD ?? "ChangeMeEditor123!";

  const adminHash = await bcrypt.hash(adminPassword, 12);
  const editorHash = await bcrypt.hash(editorPassword, 12);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Platform Administrator", role: UserRole.ADMINISTRATOR },
    create: {
      name: "Platform Administrator",
      email: adminEmail,
      passwordHash: adminHash,
      role: UserRole.ADMINISTRATOR,
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: editorEmail },
    update: { name: "Community Editor", role: UserRole.EDITOR },
    create: {
      name: "Community Editor",
      email: editorEmail,
      passwordHash: editorHash,
      role: UserRole.EDITOR,
      isActive: true,
    },
  });

  // 2. Seed all 31 official PSA Barangays
  for (const brgy of barangaysData) {
    await prisma.barangay.upsert({
      where: { slug: brgy.slug },
      update: {
        psgcOrder: brgy.psgcOrder,
        name: brgy.name,
        classification: brgy.classification,
        population2024: brgy.population2024,
        lastVerifiedAt: brgy.lastVerifiedAt ? new Date(brgy.lastVerifiedAt) : null,
        summary: brgy.summary,
        verificationStatus: brgy.verificationStatus,
        publicationStatus: brgy.publicationStatus,
      },
      create: {
        psgcOrder: brgy.psgcOrder,
        name: brgy.name,
        slug: brgy.slug,
        classification: brgy.classification,
        population2024: brgy.population2024,
        lastVerifiedAt: brgy.lastVerifiedAt ? new Date(brgy.lastVerifiedAt) : null,
        summary: brgy.summary,
        verificationStatus: brgy.verificationStatus,
        publicationStatus: brgy.publicationStatus,
      },
    });
  }

  // 3. Seed 9 destination research candidates
  for (const dest of destinationsData) {
    const barangay = dest.barangayName
      ? await prisma.barangay.findFirst({ where: { name: dest.barangayName } })
      : null;

    await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: {
        name: dest.name,
        category: dest.category,
        summary: dest.summary,
        description: dest.description,
        imageUrl: dest.imageUrl,
        isResearchCandidate: dest.isResearchCandidate,
        verificationStatus: dest.verificationStatus,
        publicationStatus: dest.publicationStatus,
      },
      create: {
        name: dest.name,
        slug: dest.slug,
        category: dest.category,
        summary: dest.summary,
        description: dest.description,
        imageUrl: dest.imageUrl,
        isResearchCandidate: dest.isResearchCandidate,
        verificationStatus: dest.verificationStatus,
        publicationStatus: dest.publicationStatus,
        barangayId: barangay?.id ?? null,
        authorId: adminUser.id,
        updatedById: adminUser.id,
      },
    });
  }

  // 4. Seed initial articles
  for (const art of articlesData) {
    await prisma.article.upsert({
      where: { slug: art.slug },
      update: {
        title: art.title,
        section: art.section,
        excerpt: art.excerpt,
        content: art.content.join("\n\n"),
        verificationStatus: art.verificationStatus,
        publicationStatus: art.publicationStatus,
      },
      create: {
        title: art.title,
        slug: art.slug,
        section: art.section,
        excerpt: art.excerpt,
        content: art.content.join("\n\n"),
        imageUrl: art.imageUrl,
        readTimeMinutes: art.readTimeMinutes,
        isDemonstration: art.isDemonstration,
        verificationStatus: art.verificationStatus,
        publicationStatus: art.publicationStatus,
        authorId: adminUser.id,
        updatedById: adminUser.id,
      },
    });
  }

  // 5. Seed demonstration businesses, events, and community services
  for (const biz of businessesData) {
    await prisma.business.upsert({
      where: { slug: biz.slug },
      update: { name: biz.name, category: biz.category, summary: biz.summary },
      create: {
        name: biz.name,
        slug: biz.slug,
        category: biz.category,
        address: biz.address,
        operatingStatus: biz.operatingStatus,
        summary: biz.summary,
        isDemonstration: biz.isDemonstration,
        verificationStatus: biz.verificationStatus,
        publicationStatus: biz.publicationStatus,
      },
    });
  }

  for (const evt of eventsData) {
    await prisma.event.upsert({
      where: { slug: evt.slug },
      update: { title: evt.title, dateDisplay: evt.dateDisplay },
      create: {
        title: evt.title,
        slug: evt.slug,
        category: evt.category,
        eventType: evt.eventType,
        dateDisplay: evt.dateDisplay,
        location: evt.location,
        summary: evt.summary,
        isDemonstration: evt.isDemonstration,
        verificationStatus: evt.verificationStatus,
        publicationStatus: evt.publicationStatus,
      },
    });
  }

  for (const svc of communityServicesData) {
    await prisma.communityService.upsert({
      where: { id: svc.id },
      update: { name: svc.name, description: svc.description },
      create: {
        id: svc.id,
        name: svc.name,
        category: svc.category,
        description: svc.description,
        verificationStatus: svc.verificationStatus,
        publicationStatus: svc.publicationStatus,
      },
    });
  }

  // 6. Seed site settings
  await prisma.siteSetting.upsert({
    where: { key: "site_name" },
    update: { value: "Discover Quezon" },
    create: {
      key: "site_name",
      value: "Discover Quezon",
      description: "Public platform display name",
    },
  });

  await prisma.siteSetting.upsert({
    where: { key: "psa_2024_population" },
    update: { value: "114521" },
    create: {
      key: "psa_2024_population",
      value: "114521",
      description: "PSA 2024 Census Population for Quezon, Bukidnon",
    },
  });

  console.log("Seed completed: 31 barangays, 9 destination candidates, and initial records.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
