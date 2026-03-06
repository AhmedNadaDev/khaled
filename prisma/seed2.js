import bcrypt from "bcrypt";
import { PrismaClient } from "../src/generated/prisma/index.js";

const prisma = new PrismaClient();

async function main() {
  const password = "password123";
  const hashedPassword = await bcrypt.hash(password, 10);
  await prisma.user.createMany({
    data: [
      {
        name: "admin",
        email: "admin@technogate.com",
        password: hashedPassword,
        role: "ADMIN",
      },
      {
        name: "brand",
        email: "brand@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
      },
      {
        name: "brand free",
        email: "brand_free@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
      },
      {
        name: "brand basic",
        email: "brand_basic@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
      },
      {
        name: "brand premium",
        email: "brand_premium@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
      },
      {
        name: "brand pro",
        email: "brand_pro@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
      },
    ],
  });

  // 1. Create Features
  await prisma.feature.createMany({
    data: [
      { name: "Custom Domain", key: "custom_domain", isAvailable: true },
      { name: "Analytics Dashboard", key: "analytics", isAvailable: true },
      { name: "Team Collaboration", key: "team_collab", isAvailable: false },
      { name: "Priority Support", key: "priority_support", isAvailable: true },
      { name: "Virtual Try On", key: "virtual_try_on", isAvailable: false },
      { name: "Skin Analysis", key: "skin_analysis", isAvailable: true },
      { name: "Find the look", key: "find_the_look", isAvailable: false },
      { name: "skin tone finder", key: "skin_tone_finder", isAvailable: true },
    ],
    skipDuplicates: true,
  });

  // 2. Create Service Plans
  const StarterPlan = await prisma.servicePlan.upsert({
    where: { name: "basic" },
    update: {},
    create: {
      name: "Basic",
      description: "Plan untuk pemula",
      price: 100,
      requestLimit: 1000,
    },
  });

  const ProfessionalPlan = await prisma.servicePlan.upsert({
    where: { name: "premium" },
    update: {},
    create: {
      name: "Premium",
      description: "Plan untuk pengguna aktif",
      price: 500,
      requestLimit: 10000,
    },
  });

  const EnterprisePlan = await prisma.servicePlan.upsert({
    where: { name: "enterprise" },
    update: {},
    create: {
      name: "Enterprise",
      description: "Plan untuk bisnis dan perusahaan",
      price: 1500,
      requestLimit: 50000,
    },
  });

  // 3. Ambil semua fitur yang sudah dibuat
  const allFeatures = await prisma.feature.findMany();

  // 4. Assign fitur ke setiap plan
  const planFeatures = [];

  for (const feature of allFeatures) {
    const key = feature.key;

    // Mapping untuk request limit berdasarkan plan & fitur
    const limits = {
      basic: {
        custom_domain: 10,
        analytics: 100,
        team_collab: 1000,
        priority_support: 1,
        virtual_try_on: 1000,
        skin_analysis: 500,
        find_the_look: 1,
        skin_tone_finder: 1,
      },
      professional: {
        custom_domain: 1000,
        analytics: 3000,
        team_collab: 6000,
        priority_support: 8000,
        virtual_try_on: 10000,
        skin_analysis: 5000,
        find_the_look: 2000,
        skin_tone_finder: 1000,
      },
      enterprise: {
        custom_domain: null,
        analytics: null,
        team_collab: null,
        priority_support: null,
        virtual_try_on: null, // unlimited
        skin_analysis: null,
        find_the_look: null,
        skin_tone_finder: null,
      },
    };

    // Starter
    planFeatures.push({
      planId: StarterPlan.id,
      featureId: feature.id,
      isEnabled: limits.basic[key] > 0,
      requestLimit: limits.basic[key] || null,
    });

    // Professional
    planFeatures.push({
      planId: ProfessionalPlan.id,
      featureId: feature.id,
      isEnabled: limits.professional[key] > 0,
      requestLimit: limits.professional[key] || null,
    });

    // Enterprise
    planFeatures.push({
      planId: EnterprisePlan.id,
      featureId: feature.id,
      isEnabled: true,
      isUnlimited: true,
      requestLimit: limits.enterprise[key], // null means unlimited
    });
  }

  // 5. Masukkan ke tabel pivot planFeature
  for (const pf of planFeatures) {
    await prisma.planFeature.upsert({
      where: {
        planId_featureId: {
          planId: pf.planId,
          featureId: pf.featureId,
        },
      },
      update: {
        isEnabled: pf.isEnabled,
        requestLimit: pf.requestLimit,
      },
      create: pf,
    });
  }

  // Seed SecurityConfiguration dengan default 2FA false
  await prisma.securityConfiguration.create({
    data: {
      enforce2FA: false,
      apiRateLimit: true,
      suspiciousActivityMonitoring: true,
      ipWhitelisting: false,
    },
  });

  // Update semua user untuk mengaktifkan 2FA default
  await prisma.user.updateMany({
    data: {
      twoFactorEnabled: true,
      loginNotificationEnabled: true,
    },
  });

  // Seed SSO Provider Settings (Google SSO disabled by default)
  await prisma.ssoProviderSetting.create({
    data: {
      provider: "google",
      clientId: "",
      clientSecret: "",
      isEnabled: false,
    },
  });

  console.log("Security configuration seeded!");
  console.log("Default 2FA settings for users updated!");
  console.log("SSO provider settings seeded!");
  console.log("all tables successfully created! 🎉");
}

main();
