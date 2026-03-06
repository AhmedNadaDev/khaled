import bcrypt from "bcrypt";
import { PrismaClient } from "../src/generated/prisma/index.js";

const prisma = new PrismaClient();

async function main() {
  const password = "password123";
  const hashedPassword = await bcrypt.hash(password, 10);
  const users = await prisma.user.createMany({
    data: [
      {
        name: "admin",
        email: "admin@novagates.com",
        password: hashedPassword,
        role: "ADMIN",
        companyName: "Novagates Solutions",
        phone: "+628111111111",
        industry: "Technology",
        country: "Indonesia",
        consultation: false,
        emailVerified: new Date(),
      },
      {
        name: "Sarah Miller",
        email: "brand@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Luna Skincare",
        phone: "+628222222222",
        industry: "Beauty",
        country: "Singapore",
        consultation: true,
        emailVerified: new Date(),
      },
      {
        name: "David Wilson",
        email: "brand_free@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Bloom Cosmetics",
        phone: "+628333333333",
        industry: "Beauty",
        country: "Malaysia",
        consultation: false,
        emailVerified: new Date(),
      },
      {
        name: "Emma Chen",
        email: "brand_basic@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Glow Essentials",
        phone: "+628444444444",
        industry: "Beauty",
        country: "Thailand",
        consultation: false,
        emailVerified: new Date(),
      },
      {
        name: "James Rodriguez",
        email: "brand_premium@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Radiant Beauty",
        phone: "+628555555555",
        industry: "Beauty",
        country: "Vietnam",
        consultation: true,
        emailVerified: new Date(),
      },
      {
        name: "Sophia Lee",
        email: "brand_pro@example.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Pure Harmony",
        phone: "+628666666666",
        industry: "Beauty",
        country: "Philippines",
        consultation: false,
        emailVerified: new Date(),
      },
    ],
  });

  const brandManagers = await prisma.user.findMany({
    where: {
      role: "BRAND_MANAGER",
    },
  });

  await prisma.brand.createMany({
    data: [
      {
        name: "Luna Skincare",
        slug: "luna-skincare",
        description: "Premium natural skincare for radiant complexion",
        website: "https://lunaskincare.com",
        userId: brandManagers.find((u) => u.companyName === "Luna Skincare").id,
        isActive: true,
      },
      {
        name: "Bloom Cosmetics",
        slug: "bloom-cosmetics",
        description: "Vegan and cruelty-free beauty products",
        website: "https://bloomcosmetics.com",
        userId: brandManagers.find((u) => u.companyName === "Bloom Cosmetics")
          .id,
        isActive: true,
      },
      {
        name: "Glow Essentials",
        slug: "glow-essentials",
        description: "Minimalist skincare for your daily glow routine",
        website: "https://glowessentials.com",
        userId: brandManagers.find((u) => u.companyName === "Glow Essentials")
          .id,
        isActive: true,
      },
      {
        name: "Radiant Beauty",
        slug: "radiant-beauty",
        description: "Luxury beauty for the modern woman",
        website: "https://radiantbeauty.com",
        userId: brandManagers.find((u) => u.companyName === "Radiant Beauty")
          .id,
        isActive: true,
      },
      {
        name: "Pure Harmony",
        slug: "pure-harmony",
        description: "Organic skincare that brings balance to your skin",
        website: "https://pureharmony.com",
        userId: brandManagers.find((u) => u.companyName === "Pure Harmony").id,
        isActive: true,
      },
    ],
  });

  // Buat team default untuk setiap user BRAND_MANAGER
  const brandUsers = await prisma.user.findMany({
    where: { role: "BRAND_MANAGER" },
  });
  for (const user of brandUsers) {
    await prisma.team.create({
      data: {
        name: `${user.name} Default Team`,
        slug: `${user.name.toLowerCase().replace(/\s+/g, "-")}-team`,
        description: `Default team for ${user.name}`,
        members: {
          create: [{ userId: user.id, role: "OWNER" }],
        },
      },
    });
  }

  // Get brand and admin user
  const brandUser = await prisma.user.findUnique({
    where: { email: "brand@example.com" },
  });
  const adminUser = await prisma.user.findUnique({
    where: { email: "admin@novagates.com" },
  });

  // Seed Support Tickets
  const ticket1 = await prisma.supportTicket.create({
    data: {
      userId: brandUser.id,
      subject: "API cannot be accessed",
      status: "OPEN",
      priority: "HIGH",
      category: "TECHNICAL",
      messages: {
        create: [
          {
            senderId: brandUser.id,
            senderType: "USER",
            message:
              "Hello admin, my API keeps returning error 500. Please help.",
          },
          {
            senderId: adminUser.id,
            senderType: "ADMIN",
            message: "Hello, we are checking the issue. Please wait a moment.",
          },
        ],
      },
    },
  });

  const ticket2 = await prisma.supportTicket.create({
    data: {
      userId: brandUser.id,
      subject: "This month's invoice is incorrect",
      status: "ANSWERED",
      priority: "MEDIUM",
      category: "BILLING",
      messages: {
        create: [
          {
            senderId: brandUser.id,
            senderType: "USER",
            message:
              "Admin, this month's invoice is higher than usual. Can you check?",
          },
          {
            senderId: adminUser.id,
            senderType: "ADMIN",
            message:
              "We have checked, there was extra API usage this month. Details have been sent to your email.",
          },
          {
            senderId: brandUser.id,
            senderType: "USER",
            message: "Okay, thank you for the information.",
          },
        ],
      },
    },
  });
  // 1. Create Feature Groups (Level 1) with prices
  await prisma.featureGroup.createMany({
    data: [
      { name: "Makeup Tryon", key: "makeup_tryon", price: 250000 },
      { name: "Accessories Tryon", key: "accessories_tryon", price: 200000 },
      { name: "Mix'n Match", key: "mix_n_match", price: 180000 },
      { name: "Skin Tone Finder", key: "skin_tone_finder", price: 100000 },
      { name: "Skin Analysis", key: "skin_analysis", price: 150000 },
      { name: "Skin Simulation", key: "skin_simulation", price: 200000 },
      { name: "Face Analyzer", key: "face_analyzer", price: 120000 },
      { name: "Personality Finder", key: "personality_finder", price: 80000 },
      { name: "Shop The Look", key: "shop_the_look", price: 180000 },
      {
        name: "Find The Look (Makeup)",
        key: "find_the_look_makeup",
        price: 220000,
      },
      {
        name: "Find The Look (Accessories)",
        key: "find_the_look_accessories",
        price: 220000,
      },
      {
        name: "Smart Beauty Mirror",
        key: "smart_beauty_mirror",
        price: 300000,
      },
      {
        name: "Assistant",
        key: "assistant",
        price: 150000,
      },
      {
        name: "AR & 3D Viewer (with AR button)",
        key: "ar_3d_viewer",
        price: 350000,
      },
      {
        name: "3D Viewer (without AR)",
        key: "3d_viewer",
        price: 280000,
      },
      {
        name: "360 Viewer (like gallery 360)",
        key: "360_viewer",
        price: 200000,
      },
    ],
    skipDuplicates: true,
  });

  const groups = await prisma.featureGroup.findMany();
  const groupMap = Object.fromEntries(groups.map((g) => [g.key, g.id]));

  // 2. Create Feature Categories (Level 2)
  const categoriesData = [
    // Makeup Tryon Categories
    { name: "Lips", key: "lips", groupId: groupMap["makeup_tryon"] },
    { name: "Eyes", key: "eyes", groupId: groupMap["makeup_tryon"] },
    { name: "Face", key: "face", groupId: groupMap["makeup_tryon"] },

    // Accessories Tryon Categories
    { name: "Head", key: "head", groupId: groupMap["accessories_tryon"] },
    {
      name: "Earrings",
      key: "earrings",
      groupId: groupMap["accessories_tryon"],
    },
    { name: "Neck", key: "neck", groupId: groupMap["accessories_tryon"] },
    { name: "Hands", key: "hands", groupId: groupMap["accessories_tryon"] },
    { name: "Nails", key: "nails", groupId: groupMap["accessories_tryon"] },
    { name: "Hair", key: "hair", groupId: groupMap["accessories_tryon"] },
    { name: "Lenses", key: "lenses", groupId: groupMap["accessories_tryon"] },

    // Mix'n Match Categories (sesuai hierarki gambar)
    { name: "Lips", key: "lips_mix", groupId: groupMap["mix_n_match"] },
    { name: "Eyes", key: "eyes_mix", groupId: groupMap["mix_n_match"] },
    { name: "Face", key: "face_mix", groupId: groupMap["mix_n_match"] },
    { name: "Head", key: "head_mix", groupId: groupMap["mix_n_match"] },

    // Skin Tone Finder Categories (sesuai hierarki gambar)
    { name: "Neck", key: "neck_skin", groupId: groupMap["skin_tone_finder"] },
    { name: "Hands", key: "hands_skin", groupId: groupMap["skin_tone_finder"] },
    { name: "Nails", key: "nails_skin", groupId: groupMap["skin_tone_finder"] },
    { name: "Hair", key: "hair_skin", groupId: groupMap["skin_tone_finder"] },
    {
      name: "Lenses",
      key: "lenses_skin",
      groupId: groupMap["skin_tone_finder"],
    },

    // Skin Analysis Categories (sesuai hierarki gambar)
    {
      name: "Dark Spots",
      key: "dark_spots",
      groupId: groupMap["skin_analysis"],
    },
    { name: "Wrinkles", key: "wrinkles", groupId: groupMap["skin_analysis"] },
    {
      name: "Uneven Skin Texture",
      key: "uneven_skin_texture",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Dark Circles",
      key: "dark_circles",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Skin Redness",
      key: "skin_redness",
      groupId: groupMap["skin_analysis"],
    },
    { name: "Oily Skin", key: "oily_skin", groupId: groupMap["skin_analysis"] },
    {
      name: "Moisture (Dry Skin)",
      key: "moisture_dry_skin",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Under Eye Bags",
      key: "under_eye_bags",
      groupId: groupMap["skin_analysis"],
    },
    { name: "Firmness", key: "firmness", groupId: groupMap["skin_analysis"] },
    {
      name: "Droopy Upper Eyelid",
      key: "droopy_upper_eyelid",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Droopy Lower Eyelid",
      key: "droopy_lower_eyelid",
      groupId: groupMap["skin_analysis"],
    },
    { name: "Acne", key: "acne", groupId: groupMap["skin_analysis"] },
    {
      name: "Radiance Skin",
      key: "radiance_skin",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Skin Scores",
      key: "skin_scores",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Generate Report",
      key: "generate_report",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Skin Report Storage",
      key: "skin_report_storage",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Skincare Product Recommendation",
      key: "skincare_product_recommendation",
      groupId: groupMap["skin_analysis"],
    },
    {
      name: "Client Profile Storage for CRM",
      key: "client_profile_storage_crm",
      groupId: groupMap["skin_analysis"],
    },

    // Skin Simulation Categories (sesuai hierarki gambar)
    {
      name: "Dark Spots",
      key: "dark_spots_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Wrinkles",
      key: "wrinkles_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Uneven Skin Texture",
      key: "uneven_skin_texture_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Dark Circles",
      key: "dark_circles_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Skin Redness",
      key: "skin_redness_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Oily Skin",
      key: "oily_skin_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Moisture (Dry Skin)",
      key: "moisture_dry_skin_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Under Eye Bags",
      key: "under_eye_bags_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Firmness",
      key: "firmness_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Droopy Upper Eyelid",
      key: "droopy_upper_eyelid_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Droopy Lower Eyelid",
      key: "droopy_lower_eyelid_sim",
      groupId: groupMap["skin_simulation"],
    },
    { name: "Acne", key: "acne_sim", groupId: groupMap["skin_simulation"] },
    {
      name: "Radiance Skin",
      key: "radiance_skin_sim",
      groupId: groupMap["skin_simulation"],
    },
    {
      name: "Skincare Product Recommendation",
      key: "skincare_product_recommendation_sim",
      groupId: groupMap["skin_simulation"],
    },

    // Face Analyzer Categories (sesuai hierarki gambar)
    { name: "Face", key: "face_analyzer", groupId: groupMap["face_analyzer"] },
    { name: "Eyes", key: "eyes_analyzer", groupId: groupMap["face_analyzer"] },
    { name: "Brows", key: "brows", groupId: groupMap["face_analyzer"] },
    { name: "Lips", key: "lips_analyzer", groupId: groupMap["face_analyzer"] },
    {
      name: "Cheekbones",
      key: "cheekbones",
      groupId: groupMap["face_analyzer"],
    },
    { name: "Nose", key: "nose", groupId: groupMap["face_analyzer"] },
    { name: "Hair", key: "hair_analyzer", groupId: groupMap["face_analyzer"] },
    {
      name: "Generate Report",
      key: "generate_report_face",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Face Report Storage",
      key: "face_report_storage",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Makeup Products Reccomendation",
      key: "makeup_products_reccomendation",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Accessories Products Recommendations",
      key: "accessories_products_recommendations",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Perfumes Recommendations",
      key: "perfumes_recommendations",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Complete Looks Recommendations",
      key: "complete_looks_recommendations",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Makeup",
      key: "makeup_face_analyzer",
      groupId: groupMap["face_analyzer"],
    },
    {
      name: "Accessories",
      key: "accessories_face_analyzer",
      groupId: groupMap["face_analyzer"],
    },

    // Personality Finder Categories (sesuai hierarki gambar)
    {
      name: "Face",
      key: "face_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Eyes",
      key: "eyes_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Brows",
      key: "brows_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Lips",
      key: "lips_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Cheekbones",
      key: "cheekbones_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Nose",
      key: "nose_personality",
      groupId: groupMap["personality_finder"],
    },
    {
      name: "Hair",
      key: "hair_personality",
      groupId: groupMap["personality_finder"],
    },

    // Shop The Look Categories (sesuai hierarki gambar)
    {
      name: "Shop the look for accessories",
      key: "shop_accessories",
      groupId: groupMap["shop_the_look"],
    },
    {
      name: "Shop the look for makeup",
      key: "shop_makeup",
      groupId: groupMap["shop_the_look"],
    },
    {
      name: "Shop the look for both accessories and makeup",
      key: "shop_both",
      groupId: groupMap["shop_the_look"],
    },
    {
      name: "Add all to cart",
      key: "add_all_to_cart",
      groupId: groupMap["shop_the_look"],
    },
    {
      name: "Try the look",
      key: "try_the_look",
      groupId: groupMap["shop_the_look"],
    },

    // Find The Look (Makeup) Categories (sesuai hierarki gambar)
    {
      name: "Lips",
      key: "lips_find",
      groupId: groupMap["find_the_look_makeup"],
    },
    {
      name: "Eyes",
      key: "eyes_find",
      groupId: groupMap["find_the_look_makeup"],
    },
    {
      name: "Face",
      key: "face_find",
      groupId: groupMap["find_the_look_makeup"],
    },

    // Find The Look (Accessories) Categories (sesuai hierarki gambar)
    {
      name: "Head",
      key: "head_find",
      groupId: groupMap["find_the_look_accessories"],
    },
    {
      name: "Neck",
      key: "neck_find",
      groupId: groupMap["find_the_look_accessories"],
    },
    {
      name: "Hands",
      key: "hands_find",
      groupId: groupMap["find_the_look_accessories"],
    },

    // Assistant Categories (sesuai hierarki gambar)
    {
      name: "Voice to Video chat",
      key: "voice_to_video_chat",
      groupId: groupMap["assistant"],
    },
    {
      name: "Text to video chat",
      key: "text_to_video_chat",
      groupId: groupMap["assistant"],
    },
    {
      name: "Text to text chat",
      key: "text_to_text_chat",
      groupId: groupMap["assistant"],
    },
    {
      name: "Text to voice chat",
      key: "text_to_voice_chat",
      groupId: groupMap["assistant"],
    },

    // AR & 3D Viewer Categories
    {
      name: "AR Features",
      key: "ar_features",
      groupId: groupMap["ar_3d_viewer"],
    },
    {
      name: "3D Model Viewer",
      key: "3d_model_viewer",
      groupId: groupMap["ar_3d_viewer"],
    },
    {
      name: "AR Button Integration",
      key: "ar_button_integration",
      groupId: groupMap["ar_3d_viewer"],
    },

    // 3D Viewer Categories (without AR)
    {
      name: "3D Model Display",
      key: "3d_model_display",
      groupId: groupMap["3d_viewer"],
    },
    {
      name: "3D Interaction",
      key: "3d_interaction",
      groupId: groupMap["3d_viewer"],
    },
    {
      name: "3D Controls",
      key: "3d_controls",
      groupId: groupMap["3d_viewer"],
    },

    // 360 Viewer Categories
    {
      name: "360 Gallery",
      key: "360_gallery",
      groupId: groupMap["360_viewer"],
    },
    {
      name: "360 Navigation",
      key: "360_navigation",
      groupId: groupMap["360_viewer"],
    },
    {
      name: "360 Controls",
      key: "360_controls",
      groupId: groupMap["360_viewer"],
    },

    // Smart Beauty Mirror Categories (sesuai hierarki gambar)
    {
      name: "Lips",
      key: "lips_mirror",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "Eyes",
      key: "eyes_mirror",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "Face",
      key: "face_mirror",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "Hair",
      key: "hair_mirror",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "Lenses",
      key: "lenses_mirror",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "180 degree view",
      key: "180_degree_view",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "360 degree view",
      key: "360_degree_view",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "3D view",
      key: "3d_view",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "180 - 360 - 3D",
      key: "180_360_3d",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "360 - 3D",
      key: "360_3d",
      groupId: groupMap["smart_beauty_mirror"],
    },
    {
      name: "Home AR",
      key: "home_ar",
      groupId: groupMap["smart_beauty_mirror"],
    },
  ];

  await prisma.featureCategory.createMany({
    data: categoriesData,
    skipDuplicates: true,
  });

  const categories = await prisma.featureCategory.findMany();
  const categoryMap = Object.fromEntries(categories.map((c) => [c.key, c.id]));

  // 3. Create Features (Level 3)
  const featuresData = [
    // Makeup Tryon - Lips Features (sesuai hierarki gambar)
    { name: "Lip Color", key: "lip_color", categoryId: categoryMap["lips"] },
    { name: "Lip Liner", key: "lip_liner", categoryId: categoryMap["lips"] },
    {
      name: "Lip Plumper",
      key: "lip_plumper",
      categoryId: categoryMap["lips"],
    },

    // Makeup Tryon - Eyes Features (sesuai hierarki gambar)
    { name: "Eye Shadow", key: "eye_shadow", categoryId: categoryMap["eyes"] },
    { name: "Eyeliner", key: "eyeliner", categoryId: categoryMap["eyes"] },
    { name: "Lashes", key: "lashes", categoryId: categoryMap["eyes"] },
    { name: "Mascara", key: "mascara", categoryId: categoryMap["eyes"] },
    { name: "Eyebrows", key: "eyebrows", categoryId: categoryMap["eyes"] },

    // Makeup Tryon - Face Features (sesuai hierarki gambar)
    { name: "Foundation", key: "foundation", categoryId: categoryMap["face"] },
    { name: "Concealer", key: "concealer", categoryId: categoryMap["face"] },
    { name: "Contour", key: "contour", categoryId: categoryMap["face"] },
    { name: "Blush", key: "blush", categoryId: categoryMap["face"] },
    { name: "Bronzer", key: "bronzer", categoryId: categoryMap["face"] },
    {
      name: "Highlighter",
      key: "highlighter",
      categoryId: categoryMap["face"],
    },

    // Accessories Tryon - Head Features
    { name: "Glasses", key: "glasses", categoryId: categoryMap["head"] },
    { name: "Sunglasses", key: "sunglasses", categoryId: categoryMap["head"] },
    { name: "Tiaras", key: "tiaras", categoryId: categoryMap["head"] },
    { name: "Hats", key: "hats", categoryId: categoryMap["head"] },
    { name: "Head Bands", key: "head_bands", categoryId: categoryMap["head"] },

    // Accessories Tryon - Earrings Features
    { name: "Earrings", key: "earrings", categoryId: categoryMap["earrings"] },

    // Accessories Tryon - Neck Features
    { name: "Pendants", key: "pendants", categoryId: categoryMap["neck"] },
    { name: "Chokers", key: "chokers", categoryId: categoryMap["neck"] },
    { name: "Scarves", key: "scarves", categoryId: categoryMap["neck"] },

    // Accessories Tryon - Hands Features
    { name: "Watches", key: "watches", categoryId: categoryMap["hands"] },
    { name: "Rings", key: "rings", categoryId: categoryMap["hands"] },
    { name: "Bracelets", key: "bracelets", categoryId: categoryMap["hands"] },
    { name: "Bangles", key: "bangles", categoryId: categoryMap["hands"] },

    // Accessories Tryon - Nails Features
    {
      name: "Nail Polish",
      key: "nail_polish",
      categoryId: categoryMap["nails"],
    },
    {
      name: "Press on Nails",
      key: "press_on_nails",
      categoryId: categoryMap["nails"],
    },

    // Accessories Tryon - Hair Features
    { name: "Hair Color", key: "hair_color", categoryId: categoryMap["hair"] },
    { name: "Hair Style", key: "hair_style", categoryId: categoryMap["hair"] },

    // Accessories Tryon - Lenses Features
    { name: "Lenses", key: "lenses", categoryId: categoryMap["lenses"] },

    // Face Analyzer Features (sesuai hierarki gambar)
    // Face Analyzer - Face Features
    {
      name: "Face Shape",
      key: "face_shape",
      categoryId: categoryMap["face_analyzer"],
    },
    {
      name: "Skin Tone",
      key: "skin_tone",
      categoryId: categoryMap["face_analyzer"],
    },

    // Face Analyzer - Eyes Features
    {
      name: "Eye shape",
      key: "eye_shape",
      categoryId: categoryMap["eyes_analyzer"],
    },
    {
      name: "Eye Angle",
      key: "eye_angle",
      categoryId: categoryMap["eyes_analyzer"],
    },
    { name: "Eyelid", key: "eyelid", categoryId: categoryMap["eyes_analyzer"] },
    {
      name: "Eye Size",
      key: "eye_size",
      categoryId: categoryMap["eyes_analyzer"],
    },
    {
      name: "Eye Distance",
      key: "eye_distance",
      categoryId: categoryMap["eyes_analyzer"],
    },
    {
      name: "Eye Color",
      key: "eye_color",
      categoryId: categoryMap["eyes_analyzer"],
    },

    // Face Analyzer - Brows Features (sesuai hierarki gambar)
    {
      name: "Eyebrow Shape",
      key: "eyebrow_shape",
      categoryId: categoryMap["brows"],
    },
    {
      name: "Eyebrow Distance",
      key: "eyebrow_distance",
      categoryId: categoryMap["brows"],
    },
    { name: "Thickiness", key: "thickiness", categoryId: categoryMap["brows"] },
    {
      name: "Eyebrow Colors",
      key: "eyebrow_colors",
      categoryId: categoryMap["brows"],
    },

    // Face Analyzer - Lips Features (sesuai hierarki gambar)
    {
      name: "Lip Shape",
      key: "lip_shape",
      categoryId: categoryMap["lips_analyzer"],
    },
    {
      name: "Lip Color",
      key: "lip_color_analyzer",
      categoryId: categoryMap["lips_analyzer"],
    },

    // Face Analyzer - Cheekbones Features (sesuai hierarki gambar)
    {
      name: "Cheekbones Shape",
      key: "cheekbones_shape",
      categoryId: categoryMap["cheekbones"],
    },

    // Face Analyzer - Nose Features (sesuai hierarki gambar)
    { name: "Nose Shape", key: "nose_shape", categoryId: categoryMap["nose"] },

    // Face Analyzer - Hair Features (sesuai hierarki gambar)
    {
      name: "Hair Color",
      key: "hair_color_analyzer",
      categoryId: categoryMap["hair_analyzer"],
    },

    // Face Analyzer - Makeup Features
    {
      name: "Makeup Recommendation",
      key: "makeup_recommendation_face",
      categoryId: categoryMap["makeup_face_analyzer"],
    },
    {
      name: "Makeup Style Analysis",
      key: "makeup_style_analysis",
      categoryId: categoryMap["makeup_face_analyzer"],
    },

    // Face Analyzer - Accessories Features
    {
      name: "Accessories Recommendation",
      key: "accessories_recommendation_face",
      categoryId: categoryMap["accessories_face_analyzer"],
    },
    {
      name: "Accessories Style Analysis",
      key: "accessories_style_analysis",
      categoryId: categoryMap["accessories_face_analyzer"],
    },

    // Smart Beauty Mirror Features
    {
      name: "Lip Color",
      key: "lip_color_mirror",
      categoryId: categoryMap["lips_mirror"],
    },
    {
      name: "Lip Plumper",
      key: "lip_plumper_mirror",
      categoryId: categoryMap["lips_mirror"],
    },
    {
      name: "Eye Shadow",
      key: "eye_shadow_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Eyeliner",
      key: "eyeliner_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Lashes",
      key: "lashes_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Eyebrows",
      key: "eyebrows_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Mascara",
      key: "mascara_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Foundation",
      key: "foundation_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Concealer",
      key: "concealer_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Contour",
      key: "contour_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Blush",
      key: "blush_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Highlighter",
      key: "highlighter_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Hair Color",
      key: "hair_color_mirror",
      categoryId: categoryMap["hair_mirror"],
    },
    {
      name: "Lenses",
      key: "lenses_mirror",
      categoryId: categoryMap["lenses_mirror"],
    },
  ];

  // Add missing features for Skin Analysis, Skin Simulation, etc.
  const additionalFeaturesData = [
    // Skin Analysis Features
    {
      name: "Dark Spots",
      key: "dark_spots",
      categoryId: categoryMap["dark_spots"],
    },
    { name: "Wrinkles", key: "wrinkles", categoryId: categoryMap["wrinkles"] },
    {
      name: "Uneven Skin Texture",
      key: "uneven_skin_texture",
      categoryId: categoryMap["uneven_skin_texture"],
    },
    {
      name: "Dark Circles",
      key: "dark_circles",
      categoryId: categoryMap["dark_circles"],
    },
    {
      name: "Skin Redness",
      key: "skin_redness",
      categoryId: categoryMap["skin_redness"],
    },
    {
      name: "Oily Skin",
      key: "oily_skin",
      categoryId: categoryMap["oily_skin"],
    },
    {
      name: "Moisture (Dry Skin)",
      key: "moisture_dry_skin",
      categoryId: categoryMap["moisture_dry_skin"],
    },
    {
      name: "Under Eye Bags",
      key: "under_eye_bags",
      categoryId: categoryMap["under_eye_bags"],
    },
    { name: "Firmness", key: "firmness", categoryId: categoryMap["firmness"] },
    {
      name: "Droopy Upper Eyelid",
      key: "droopy_upper_eyelid",
      categoryId: categoryMap["droopy_upper_eyelid"],
    },
    {
      name: "Droopy Lower Eyelid",
      key: "droopy_lower_eyelid",
      categoryId: categoryMap["droopy_lower_eyelid"],
    },
    { name: "Acne", key: "acne", categoryId: categoryMap["acne"] },
    {
      name: "Radiance Skin",
      key: "radiance_skin",
      categoryId: categoryMap["radiance_skin"],
    },
    {
      name: "Skin Scores",
      key: "skin_scores",
      categoryId: categoryMap["skin_scores"],
    },
    {
      name: "Generate Report",
      key: "generate_report",
      categoryId: categoryMap["generate_report"],
    },
    {
      name: "Skin Report Storage",
      key: "skin_report_storage",
      categoryId: categoryMap["skin_report_storage"],
    },
    {
      name: "Skincare Product Recommendation",
      key: "skincare_product_recommendation",
      categoryId: categoryMap["skincare_product_recommendation"],
    },
    {
      name: "Client Profile Storage for CRM",
      key: "client_profile_storage_crm",
      categoryId: categoryMap["client_profile_storage_crm"],
    },

    // Mix'n Match Features (sesuai hierarki gambar)
    // Mix'n Match - Lips Features
    {
      name: "Lipstick",
      key: "lipstick_mix",
      categoryId: categoryMap["lips_mix"],
    },
    {
      name: "Lip Liner",
      key: "lip_liner_mix",
      categoryId: categoryMap["lips_mix"],
    },
    {
      name: "Lip Plumper",
      key: "lip_plumper_mix",
      categoryId: categoryMap["lips_mix"],
    },

    // Mix'n Match - Eyes Features
    {
      name: "Eye Shadow",
      key: "eye_shadow_mix",
      categoryId: categoryMap["eyes_mix"],
    },
    {
      name: "Eyeliner",
      key: "eyeliner_mix",
      categoryId: categoryMap["eyes_mix"],
    },
    { name: "Lashes", key: "lashes_mix", categoryId: categoryMap["eyes_mix"] },
    {
      name: "Mascara",
      key: "mascara_mix",
      categoryId: categoryMap["eyes_mix"],
    },
    {
      name: "Eyebrows",
      key: "eyebrows_mix",
      categoryId: categoryMap["eyes_mix"],
    },

    // Mix'n Match - Face Features
    {
      name: "Foundation",
      key: "foundation_mix",
      categoryId: categoryMap["face_mix"],
    },
    {
      name: "Concealer",
      key: "concealer_mix",
      categoryId: categoryMap["face_mix"],
    },
    {
      name: "Contour",
      key: "contour_mix",
      categoryId: categoryMap["face_mix"],
    },
    { name: "Blush", key: "blush_mix", categoryId: categoryMap["face_mix"] },
    {
      name: "Bronzer",
      key: "bronzer_mix",
      categoryId: categoryMap["face_mix"],
    },
    {
      name: "Highlighter",
      key: "highlighter_mix",
      categoryId: categoryMap["face_mix"],
    },

    // Mix'n Match - Head Features
    {
      name: "Glasses",
      key: "glasses_mix",
      categoryId: categoryMap["head_mix"],
    },
    {
      name: "Sunglasses",
      key: "sunglasses_mix",
      categoryId: categoryMap["head_mix"],
    },
    {
      name: "Earrings",
      key: "earrings_mix",
      categoryId: categoryMap["head_mix"],
    },
    { name: "Tiaras", key: "tiaras_mix", categoryId: categoryMap["head_mix"] },
    { name: "Hats", key: "hats_mix", categoryId: categoryMap["head_mix"] },
    {
      name: "Head Bands",
      key: "head_bands_mix",
      categoryId: categoryMap["head_mix"],
    },

    // Skin Tone Finder Features (sesuai hierarki gambar)
    // Skin Tone Finder - Neck Features
    {
      name: "Pendants",
      key: "pendants_skin",
      categoryId: categoryMap["neck_skin"],
    },
    {
      name: "Necklaces",
      key: "necklaces_skin",
      categoryId: categoryMap["neck_skin"],
    },
    {
      name: "Chokers",
      key: "chokers_skin",
      categoryId: categoryMap["neck_skin"],
    },
    {
      name: "Scarves",
      key: "scarves_skin",
      categoryId: categoryMap["neck_skin"],
    },

    // Skin Tone Finder - Hands Features
    {
      name: "Watches",
      key: "watches_skin",
      categoryId: categoryMap["hands_skin"],
    },
    { name: "Rings", key: "rings_skin", categoryId: categoryMap["hands_skin"] },
    {
      name: "Bracelets",
      key: "bracelets_skin",
      categoryId: categoryMap["hands_skin"],
    },
    {
      name: "Bangles",
      key: "bangles_skin",
      categoryId: categoryMap["hands_skin"],
    },

    // Skin Tone Finder - Nails Features
    {
      name: "Nail Polish",
      key: "nail_polish_skin",
      categoryId: categoryMap["nails_skin"],
    },
    {
      name: "Press on Nails",
      key: "press_on_nails_skin",
      categoryId: categoryMap["nails_skin"],
    },

    // Skin Tone Finder - Hair Features (tanpa sub-features)
    { name: "Hair", key: "hair_skin", categoryId: categoryMap["hair_skin"] },

    // Skin Tone Finder - Lenses Features (tanpa sub-features)
    {
      name: "Lenses",
      key: "lenses_skin",
      categoryId: categoryMap["lenses_skin"],
    },

    // Skin Simulation Features (same as Skin Analysis)
    {
      name: "Dark Spots",
      key: "dark_spots_sim",
      categoryId: categoryMap["dark_spots_sim"],
    },
    {
      name: "Wrinkles",
      key: "wrinkles_sim",
      categoryId: categoryMap["wrinkles_sim"],
    },
    {
      name: "Uneven Skin Texture",
      key: "uneven_skin_texture_sim",
      categoryId: categoryMap["uneven_skin_texture_sim"],
    },
    {
      name: "Dark Circles",
      key: "dark_circles_sim",
      categoryId: categoryMap["dark_circles_sim"],
    },
    {
      name: "Skin Redness",
      key: "skin_redness_sim",
      categoryId: categoryMap["skin_redness_sim"],
    },
    {
      name: "Oily Skin",
      key: "oily_skin_sim",
      categoryId: categoryMap["oily_skin_sim"],
    },
    {
      name: "Moisture (Dry Skin)",
      key: "moisture_dry_skin_sim",
      categoryId: categoryMap["moisture_dry_skin_sim"],
    },
    {
      name: "Under Eye Bags",
      key: "under_eye_bags_sim",
      categoryId: categoryMap["under_eye_bags_sim"],
    },
    {
      name: "Firmness",
      key: "firmness_sim",
      categoryId: categoryMap["firmness_sim"],
    },
    {
      name: "Droopy Upper Eyelid",
      key: "droopy_upper_eyelid_sim",
      categoryId: categoryMap["droopy_upper_eyelid_sim"],
    },
    {
      name: "Droopy Lower Eyelid",
      key: "droopy_lower_eyelid_sim",
      categoryId: categoryMap["droopy_lower_eyelid_sim"],
    },
    { name: "Acne", key: "acne_sim", categoryId: categoryMap["acne_sim"] },
    {
      name: "Radiance Skin",
      key: "radiance_skin_sim",
      categoryId: categoryMap["radiance_skin_sim"],
    },
    {
      name: "Skincare Product Recommendation",
      key: "skincare_product_recommendation_sim",
      categoryId: categoryMap["skincare_product_recommendation_sim"],
    },

    // Face Analyzer Additional Features (sesuai hierarki gambar)
    {
      name: "Generate Report",
      key: "generate_report_face",
      categoryId: categoryMap["generate_report_face"],
    },
    {
      name: "Face Report Storage",
      key: "face_report_storage",
      categoryId: categoryMap["face_report_storage"],
    },
    {
      name: "Makeup Products Reccomendation",
      key: "makeup_products_reccomendation",
      categoryId: categoryMap["makeup_products_reccomendation"],
    },
    {
      name: "Accessories Products Recommendations",
      key: "accessories_products_recommendations",
      categoryId: categoryMap["accessories_products_recommendations"],
    },
    {
      name: "Perfumes Recommendations",
      key: "perfumes_recommendations",
      categoryId: categoryMap["perfumes_recommendations"],
    },
    {
      name: "Complete Looks Recommendations",
      key: "complete_looks_recommendations",
      categoryId: categoryMap["complete_looks_recommendations"],
    },

    // Personality Finder Features (sesuai hierarki gambar)
    // Personality Finder - Face Features
    {
      name: "Face Shape",
      key: "face_shape_personality",
      categoryId: categoryMap["face_personality"],
    },
    {
      name: "Skin Tone",
      key: "skin_tone_personality",
      categoryId: categoryMap["face_personality"],
    },

    // Personality Finder - Eyes Features
    {
      name: "Eye shape",
      key: "eye_shape_personality",
      categoryId: categoryMap["eyes_personality"],
    },
    {
      name: "Eye Angle",
      key: "eye_angle_personality",
      categoryId: categoryMap["eyes_personality"],
    },
    {
      name: "Eyelid",
      key: "eyelid_personality",
      categoryId: categoryMap["eyes_personality"],
    },
    {
      name: "Eye Size",
      key: "eye_size_personality",
      categoryId: categoryMap["eyes_personality"],
    },
    {
      name: "Eye Distance",
      key: "eye_distance_personality",
      categoryId: categoryMap["eyes_personality"],
    },
    {
      name: "Eye Color",
      key: "eye_color_personality",
      categoryId: categoryMap["eyes_personality"],
    },

    // Personality Finder - Brows Features
    {
      name: "Eyebrow Shape",
      key: "eyebrow_shape_personality",
      categoryId: categoryMap["brows_personality"],
    },
    {
      name: "Eyebrow Distance",
      key: "eyebrow_distance_personality",
      categoryId: categoryMap["brows_personality"],
    },
    {
      name: "Thickiness",
      key: "thickiness_personality",
      categoryId: categoryMap["brows_personality"],
    },
    {
      name: "Eyebrow Colors",
      key: "eyebrow_colors_personality",
      categoryId: categoryMap["brows_personality"],
    },

    // Personality Finder - Lips Features
    {
      name: "Lip Shape",
      key: "lip_shape_personality",
      categoryId: categoryMap["lips_personality"],
    },
    {
      name: "Lip Color",
      key: "lip_color_personality",
      categoryId: categoryMap["lips_personality"],
    },

    // Personality Finder - Cheekbones Features
    {
      name: "Cheekbones Shape",
      key: "cheekbones_shape_personality",
      categoryId: categoryMap["cheekbones_personality"],
    },

    // Personality Finder - Nose Features
    {
      name: "Nose Shape",
      key: "nose_shape_personality",
      categoryId: categoryMap["nose_personality"],
    },

    // Personality Finder - Hair Features
    {
      name: "Hair Color",
      key: "hair_color_personality",
      categoryId: categoryMap["hair_personality"],
    },

    // Shop The Look Features (sesuai hierarki gambar)
    {
      name: "Shop the look for accessories",
      key: "shop_accessories",
      categoryId: categoryMap["shop_accessories"],
    },
    {
      name: "Shop the look for makeup",
      key: "shop_makeup",
      categoryId: categoryMap["shop_makeup"],
    },
    {
      name: "Shop the look for both accessories and makeup",
      key: "shop_both",
      categoryId: categoryMap["shop_both"],
    },
    {
      name: "Add all to cart",
      key: "add_all_to_cart",
      categoryId: categoryMap["add_all_to_cart"],
    },
    {
      name: "Try the look",
      key: "try_the_look",
      categoryId: categoryMap["try_the_look"],
    },

    // Find The Look (Makeup) Features (sesuai hierarki gambar)
    // Find The Look (Makeup) - Lips Features
    {
      name: "Lip Color",
      key: "lip_color_find",
      categoryId: categoryMap["lips_find"],
    },
    {
      name: "Lip Liner",
      key: "lip_liner_find",
      categoryId: categoryMap["lips_find"],
    },
    {
      name: "Lip Plumper",
      key: "lip_plumper_find",
      categoryId: categoryMap["lips_find"],
    },

    // Find The Look (Makeup) - Eyes Features
    {
      name: "Eye Shadow",
      key: "eye_shadow_find",
      categoryId: categoryMap["eyes_find"],
    },
    {
      name: "Eyeliner",
      key: "eyeliner_find",
      categoryId: categoryMap["eyes_find"],
    },
    {
      name: "Lashes",
      key: "lashes_find",
      categoryId: categoryMap["eyes_find"],
    },
    {
      name: "Mascara",
      key: "mascara_find",
      categoryId: categoryMap["eyes_find"],
    },
    {
      name: "Eyebrows",
      key: "eyebrows_find",
      categoryId: categoryMap["eyes_find"],
    },

    // Find The Look (Makeup) - Face Features
    {
      name: "Foundation",
      key: "foundation_find",
      categoryId: categoryMap["face_find"],
    },
    {
      name: "Concealer",
      key: "concealer_find",
      categoryId: categoryMap["face_find"],
    },
    {
      name: "Contour",
      key: "contour_find",
      categoryId: categoryMap["face_find"],
    },
    { name: "Blush", key: "blush_find", categoryId: categoryMap["face_find"] },
    {
      name: "Bronzer",
      key: "bronzer_find",
      categoryId: categoryMap["face_find"],
    },
    {
      name: "Highlighter",
      key: "highlighter_find",
      categoryId: categoryMap["face_find"],
    },

    // Find The Look (Accessories) Features (sesuai hierarki gambar)
    // Find The Look (Accessories) - Head Features
    {
      name: "Glasses",
      key: "glasses_find",
      categoryId: categoryMap["head_find"],
    },
    {
      name: "Sunglasses",
      key: "sunglasses_find",
      categoryId: categoryMap["head_find"],
    },
    {
      name: "Earrings",
      key: "earrings_find",
      categoryId: categoryMap["head_find"],
    },
    {
      name: "Tiaras",
      key: "tiaras_find",
      categoryId: categoryMap["head_find"],
    },
    { name: "Hats", key: "hats_find", categoryId: categoryMap["head_find"] },
    {
      name: "Head Bands",
      key: "head_bands_find",
      categoryId: categoryMap["head_find"],
    },

    // Find The Look (Accessories) - Neck Features
    {
      name: "Pendants",
      key: "pendants_find",
      categoryId: categoryMap["neck_find"],
    },
    {
      name: "Necklaces",
      key: "necklaces_find",
      categoryId: categoryMap["neck_find"],
    },
    {
      name: "Chokers",
      key: "chokers_find",
      categoryId: categoryMap["neck_find"],
    },
    {
      name: "Scarves",
      key: "scarves_find",
      categoryId: categoryMap["neck_find"],
    },

    // Find The Look (Accessories) - Hands Features
    {
      name: "Watches",
      key: "watches_find",
      categoryId: categoryMap["hands_find"],
    },
    { name: "Rings", key: "rings_find", categoryId: categoryMap["hands_find"] },
    {
      name: "Bracelets",
      key: "bracelets_find",
      categoryId: categoryMap["hands_find"],
    },
    {
      name: "Bangles",
      key: "bangles_find",
      categoryId: categoryMap["hands_find"],
    },

    // Smart Beauty Mirror Features (sesuai hierarki gambar)
    // Smart Beauty Mirror - Lips Features
    {
      name: "Lip Color",
      key: "lip_color_mirror",
      categoryId: categoryMap["lips_mirror"],
    },
    {
      name: "Lip Liner",
      key: "lip_liner_mirror",
      categoryId: categoryMap["lips_mirror"],
    },
    {
      name: "Lip Plumper",
      key: "lip_plumper_mirror",
      categoryId: categoryMap["lips_mirror"],
    },

    // Smart Beauty Mirror - Eyes Features
    {
      name: "Eye Shadow",
      key: "eye_shadow_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Eyeliner",
      key: "eyeliner_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Lashes",
      key: "lashes_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Mascara",
      key: "mascara_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },
    {
      name: "Eyebrows",
      key: "eyebrows_mirror",
      categoryId: categoryMap["eyes_mirror"],
    },

    // Smart Beauty Mirror - Face Features
    {
      name: "Foundation",
      key: "foundation_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Concealer",
      key: "concealer_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Contour",
      key: "contour_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Blush",
      key: "blush_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Bronzer",
      key: "bronzer_mirror",
      categoryId: categoryMap["face_mirror"],
    },
    {
      name: "Highlighter",
      key: "highlighter_mirror",
      categoryId: categoryMap["face_mirror"],
    },

    // AR & 3D Viewer Features
    {
      name: "AR Camera Integration",
      key: "ar_camera_integration",
      categoryId: categoryMap["ar_features"],
    },
    {
      name: "AR Object Placement",
      key: "ar_object_placement",
      categoryId: categoryMap["ar_features"],
    },
    {
      name: "3D Model Loading",
      key: "3d_model_loading",
      categoryId: categoryMap["3d_model_viewer"],
    },
    {
      name: "3D Model Rendering",
      key: "3d_model_rendering",
      categoryId: categoryMap["3d_model_viewer"],
    },
    {
      name: "AR Button UI",
      key: "ar_button_ui",
      categoryId: categoryMap["ar_button_integration"],
    },
    {
      name: "AR Button Functionality",
      key: "ar_button_functionality",
      categoryId: categoryMap["ar_button_integration"],
    },

    // 3D Viewer Features (without AR)
    {
      name: "3D Model Display",
      key: "3d_model_display_feature",
      categoryId: categoryMap["3d_model_display"],
    },
    {
      name: "3D Model Rotation",
      key: "3d_model_rotation",
      categoryId: categoryMap["3d_interaction"],
    },
    {
      name: "3D Model Zoom",
      key: "3d_model_zoom",
      categoryId: categoryMap["3d_interaction"],
    },
    {
      name: "3D Controls UI",
      key: "3d_controls_ui",
      categoryId: categoryMap["3d_controls"],
    },
    {
      name: "3D Controls Logic",
      key: "3d_controls_logic",
      categoryId: categoryMap["3d_controls"],
    },

    // 360 Viewer Features
    {
      name: "360 Image Display",
      key: "360_image_display",
      categoryId: categoryMap["360_gallery"],
    },
    {
      name: "360 Image Loading",
      key: "360_image_loading",
      categoryId: categoryMap["360_gallery"],
    },
    {
      name: "360 Navigation Controls",
      key: "360_navigation_controls",
      categoryId: categoryMap["360_navigation"],
    },
    {
      name: "360 Touch Controls",
      key: "360_touch_controls",
      categoryId: categoryMap["360_controls"],
    },
    {
      name: "360 Mouse Controls",
      key: "360_mouse_controls",
      categoryId: categoryMap["360_controls"],
    },
  ];

  await prisma.feature.createMany({
    data: [...featuresData, ...additionalFeaturesData],
    skipDuplicates: true,
  });

  const features = await prisma.feature.findMany();
  const featureMap = Object.fromEntries(features.map((f) => [f.key, f.id]));

  // 4. Create SubFeatures (Level 4)
  const subFeaturesData = [
    // Makeup Tryon - Lip Color SubFeatures (sesuai hierarki gambar)
    {
      name: "Color Type",
      key: "color_type",
      featureId: featureMap["lip_color"],
    },
    { name: "Texture", key: "texture", featureId: featureMap["lip_color"] },

    // Makeup Tryon - Lip Liner SubFeatures (sesuai hierarki gambar)
    { name: "Shapes", key: "shapes", featureId: featureMap["lip_liner"] },

    // Makeup Tryon - Lip Plumper SubFeatures
    {
      name: "Intensity",
      key: "intensity",
      featureId: featureMap["lip_plumper"],
    },

    // Makeup Tryon - Eye Shadow SubFeatures
    {
      name: "Texture",
      key: "eye_shadow_texture",
      featureId: featureMap["eye_shadow"],
    },
    {
      name: "Color Type",
      key: "eye_shadow_color_type",
      featureId: featureMap["eye_shadow"],
    },

    // Makeup Tryon - Eyeliner SubFeatures
    { name: "Shape", key: "shape", featureId: featureMap["eyeliner"] },

    // Makeup Tryon - Lashes SubFeatures
    { name: "Shape", key: "lashes_shape", featureId: featureMap["lashes"] },

    // Makeup Tryon - Eyebrows SubFeatures (sesuai hierarki gambar)
    {
      name: "Each Shape",
      key: "eyebrows_shape",
      featureId: featureMap["eyebrows"],
    },
    {
      name: "Intensity Bar",
      key: "eyebrows_intensity_bar",
      featureId: featureMap["eyebrows"],
    },

    // Makeup Tryon - Contour SubFeatures (sesuai hierarki gambar)
    {
      name: "Each Color Type",
      key: "contour_color_type",
      featureId: featureMap["contour"],
    },
    {
      name: "Each Shape for Color Type One",
      key: "contour_shape_one",
      featureId: featureMap["contour"],
    },
    {
      name: "Each Shape for Color Type Dual",
      key: "contour_shape_dual",
      featureId: featureMap["contour"],
    },

    // Makeup Tryon - Blush SubFeatures (sesuai hierarki gambar)
    {
      name: "Each Texture",
      key: "blush_texture",
      featureId: featureMap["blush"],
    },
    { name: "Each Shape", key: "blush_shape", featureId: featureMap["blush"] },

    // Makeup Tryon - Bronzer SubFeatures (sesuai hierarki gambar)
    {
      name: "Each Shape",
      key: "bronzer_shape",
      featureId: featureMap["bronzer"],
    },

    // Makeup Tryon - Highlighter SubFeatures (sesuai hierarki gambar)
    {
      name: "Each Texture",
      key: "highlighter_texture",
      featureId: featureMap["highlighter"],
    },
    {
      name: "Each Shape",
      key: "highlighter_shape",
      featureId: featureMap["highlighter"],
    },

    // Accessories Tryon - Head SubFeatures
    {
      name: "Each Shape",
      key: "glasses_shape",
      featureId: featureMap["glasses"],
    },
    {
      name: "Each Material",
      key: "glasses_material",
      featureId: featureMap["glasses"],
    },
    {
      name: "Each Shape",
      key: "sunglasses_shape",
      featureId: featureMap["sunglasses"],
    },
    {
      name: "Each Material",
      key: "sunglasses_material",
      featureId: featureMap["sunglasses"],
    },
    {
      name: "Each shape",
      key: "earrings_shape",
      featureId: featureMap["earrings"],
    },
    {
      name: "Each Occasion",
      key: "tiaras_occasion",
      featureId: featureMap["tiaras"],
    },
    {
      name: "Each Material",
      key: "tiaras_material",
      featureId: featureMap["tiaras"],
    },
    {
      name: "Each Occasion",
      key: "hats_occasion",
      featureId: featureMap["hats"],
    },
    { name: "Each Fabric", key: "hats_fabric", featureId: featureMap["hats"] },
    {
      name: "Each Material",
      key: "head_bands_material",
      featureId: featureMap["head_bands"],
    },

    // Accessories Tryon - Neck SubFeatures
    {
      name: "Each Material",
      key: "scarves_material",
      featureId: featureMap["scarves"],
    },

    // Accessories Tryon - Hands SubFeatures
    {
      name: "Each Shape",
      key: "watches_shape",
      featureId: featureMap["watches"],
    },
    {
      name: "Each Material",
      key: "watches_material",
      featureId: featureMap["watches"],
    },
    {
      name: "Each Material",
      key: "rings_material",
      featureId: featureMap["rings"],
    },
    {
      name: "Each Material",
      key: "bracelets_material",
      featureId: featureMap["bracelets"],
    },
    {
      name: "Each Material",
      key: "bangles_material",
      featureId: featureMap["bangles"],
    },

    // Accessories Tryon - Nails SubFeatures
    {
      name: "Each texture",
      key: "nail_polish_texture",
      featureId: featureMap["nail_polish"],
    },
    {
      name: "Each Nail Shape",
      key: "press_on_nails_shape",
      featureId: featureMap["press_on_nails"],
    },

    // Find The Look (Makeup) SubFeatures (sesuai hierarki gambar)
    // Find The Look (Makeup) - Lip Color SubFeatures
    {
      name: "Each Color Type",
      key: "lip_color_color_type_find",
      featureId: featureMap["lip_color_find"],
    },
    {
      name: "Each Texture",
      key: "lip_color_texture_find",
      featureId: featureMap["lip_color_find"],
    },

    // Find The Look (Makeup) - Lip Liner SubFeatures
    {
      name: "Each Shapes",
      key: "lip_liner_shapes_find",
      featureId: featureMap["lip_liner_find"],
    },

    // Find The Look (Makeup) - Eye Shadow SubFeatures
    {
      name: "Each Texture",
      key: "eye_shadow_texture_find",
      featureId: featureMap["eye_shadow_find"],
    },
    {
      name: "Each Color Type",
      key: "eye_shadow_color_type_find",
      featureId: featureMap["eye_shadow_find"],
    },

    // Find The Look (Makeup) - Eyeliner SubFeatures
    {
      name: "Each Shape",
      key: "eyeliner_shape_find",
      featureId: featureMap["eyeliner_find"],
    },

    // Find The Look (Makeup) - Lashes SubFeatures
    {
      name: "Each Shape",
      key: "lashes_shape_find",
      featureId: featureMap["lashes_find"],
    },

    // Find The Look (Makeup) - Eyebrows SubFeatures
    {
      name: "Each Shape",
      key: "eyebrows_shape_find",
      featureId: featureMap["eyebrows_find"],
    },
    {
      name: "Intensity Bar",
      key: "eyebrows_intensity_bar_find",
      featureId: featureMap["eyebrows_find"],
    },

    // Find The Look (Makeup) - Contour SubFeatures
    {
      name: "Each Color Type",
      key: "contour_color_type_find",
      featureId: featureMap["contour_find"],
    },
    {
      name: "Each Shape for Color Type One",
      key: "contour_shape_one_find",
      featureId: featureMap["contour_find"],
    },
    {
      name: "Each Shape for Color Type Dual",
      key: "contour_shape_dual_find",
      featureId: featureMap["contour_find"],
    },

    // Find The Look (Makeup) - Blush SubFeatures
    {
      name: "Each Texture",
      key: "blush_texture_find",
      featureId: featureMap["blush_find"],
    },
    {
      name: "Each Shape",
      key: "blush_shape_find",
      featureId: featureMap["blush_find"],
    },

    // Find The Look (Makeup) - Bronzer SubFeatures
    {
      name: "Each Shape",
      key: "bronzer_shape_find",
      featureId: featureMap["bronzer_find"],
    },

    // Find The Look (Makeup) - Highlighter SubFeatures
    {
      name: "Each Texture",
      key: "highlighter_texture_find",
      featureId: featureMap["highlighter_find"],
    },
    {
      name: "Each Shape",
      key: "highlighter_shape_find",
      featureId: featureMap["highlighter_find"],
    },

    // Find The Look (Accessories) SubFeatures (sesuai hierarki gambar)
    // Find The Look (Accessories) - Glasses SubFeatures
    {
      name: "Each Shape",
      key: "glasses_shape_find",
      featureId: featureMap["glasses_find"],
    },
    {
      name: "Each Material",
      key: "glasses_material_find",
      featureId: featureMap["glasses_find"],
    },

    // Find The Look (Accessories) - Sunglasses SubFeatures
    {
      name: "Each Shape",
      key: "sunglasses_shape_find",
      featureId: featureMap["sunglasses_find"],
    },
    {
      name: "Each Material",
      key: "sunglasses_material_find",
      featureId: featureMap["sunglasses_find"],
    },

    // Find The Look (Accessories) - Earrings SubFeatures
    {
      name: "Each shape",
      key: "earrings_shape_find",
      featureId: featureMap["earrings_find"],
    },

    // Find The Look (Accessories) - Tiaras SubFeatures
    {
      name: "Each Occasion",
      key: "tiaras_occasion_find",
      featureId: featureMap["tiaras_find"],
    },
    {
      name: "Each Material",
      key: "tiaras_material_find",
      featureId: featureMap["tiaras_find"],
    },

    // Find The Look (Accessories) - Hats SubFeatures
    {
      name: "Each Occasion",
      key: "hats_occasion_find",
      featureId: featureMap["hats_find"],
    },
    {
      name: "Each Fabric",
      key: "hats_fabric_find",
      featureId: featureMap["hats_find"],
    },

    // Find The Look (Accessories) - Head Bands SubFeatures
    {
      name: "Each Material",
      key: "head_bands_material_find",
      featureId: featureMap["head_bands_find"],
    },

    // Find The Look (Accessories) - Pendants SubFeatures
    {
      name: "Each Material",
      key: "pendants_material_find",
      featureId: featureMap["pendants_find"],
    },

    // Find The Look (Accessories) - Necklaces SubFeatures
    {
      name: "Each Material",
      key: "necklaces_material_find",
      featureId: featureMap["necklaces_find"],
    },

    // Find The Look (Accessories) - Chokers SubFeatures
    {
      name: "Each Material",
      key: "chokers_material_find",
      featureId: featureMap["chokers_find"],
    },

    // Find The Look (Accessories) - Scarves SubFeatures
    {
      name: "Each Material",
      key: "scarves_material_find",
      featureId: featureMap["scarves_find"],
    },

    // Find The Look (Accessories) - Watches SubFeatures
    {
      name: "Each Shape",
      key: "watches_shape_find",
      featureId: featureMap["watches_find"],
    },
    {
      name: "Each Material",
      key: "watches_material_find",
      featureId: featureMap["watches_find"],
    },

    // Find The Look (Accessories) - Rings SubFeatures
    {
      name: "Each Material",
      key: "rings_material_find",
      featureId: featureMap["rings_find"],
    },

    // Find The Look (Accessories) - Bracelets SubFeatures
    {
      name: "Each Material",
      key: "bracelets_material_find",
      featureId: featureMap["bracelets_find"],
    },

    // Find The Look (Accessories) - Bangles SubFeatures
    {
      name: "Each Material",
      key: "bangles_material_find",
      featureId: featureMap["bangles_find"],
    },
  ];

  await prisma.subFeature.createMany({
    data: subFeaturesData,
    skipDuplicates: true,
  });

  const subFeatures = await prisma.subFeature.findMany();
  const subFeatureMap = Object.fromEntries(
    subFeatures.map((sf) => [sf.key, sf.id]),
  );

  // 5. Create Options (Level 5)
  const optionsData = [
    // Makeup Tryon - Lip Color Options (sesuai hierarki gambar)
    {
      name: "Single",
      key: "single",
      subFeatureId: subFeatureMap["color_type"],
    },
    {
      name: "Dual",
      key: "dual",
      subFeatureId: subFeatureMap["color_type"],
    },
    {
      name: "Ombre",
      key: "ombre",
      subFeatureId: subFeatureMap["color_type"],
    },

    // Lip Color Texture Options (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "shimmer",
      subFeatureId: subFeatureMap["texture"],
    },
    {
      name: "Matte",
      key: "matte",
      subFeatureId: subFeatureMap["texture"],
    },
    {
      name: "Glossy",
      key: "glossy",
      subFeatureId: subFeatureMap["texture"],
    },
    {
      name: "Satin",
      key: "satin",
      subFeatureId: subFeatureMap["texture"],
    },
    {
      name: "Metallic",
      key: "metallic",
      subFeatureId: subFeatureMap["texture"],
    },
    {
      name: "Sheer",
      key: "sheer",
      subFeatureId: subFeatureMap["texture"],
    },

    // Lip Liner Shapes Options (sesuai hierarki gambar)
    {
      name: "Shape 1",
      key: "shape_1",
      subFeatureId: subFeatureMap["shapes"],
    },
    {
      name: "Shape 2",
      key: "shape_2",
      subFeatureId: subFeatureMap["shapes"],
    },
    {
      name: "Shape 3",
      key: "shape_3",
      subFeatureId: subFeatureMap["shapes"],
    },
    {
      name: "Shape 4",
      key: "shape_4",
      subFeatureId: subFeatureMap["shapes"],
    },
    {
      name: "Shape 5",
      key: "shape_5",
      subFeatureId: subFeatureMap["shapes"],
    },

    // Eye Shadow Texture Options (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "eye_shadow_shimmer",
      subFeatureId: subFeatureMap["eye_shadow_texture"],
    },
    {
      name: "Matte",
      key: "eye_shadow_matte",
      subFeatureId: subFeatureMap["eye_shadow_texture"],
    },
    {
      name: "Metallic",
      key: "eye_shadow_metallic",
      subFeatureId: subFeatureMap["eye_shadow_texture"],
    },

    // Eye Shadow Color Type Options (sesuai hierarki gambar)
    {
      name: "One",
      key: "one",
      subFeatureId: subFeatureMap["eye_shadow_color_type"],
    },
    {
      name: "Dual",
      key: "dual_eye",
      subFeatureId: subFeatureMap["eye_shadow_color_type"],
    },
    {
      name: "Tri",
      key: "tri",
      subFeatureId: subFeatureMap["eye_shadow_color_type"],
    },
    {
      name: "Quad",
      key: "quad",
      subFeatureId: subFeatureMap["eye_shadow_color_type"],
    },
    {
      name: "Penta",
      key: "penta",
      subFeatureId: subFeatureMap["eye_shadow_color_type"],
    },

    // Eyeliner Shape Options (Shape 1-15)
    {
      name: "Shape 1",
      key: "eyeliner_shape_1",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 2",
      key: "eyeliner_shape_2",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 3",
      key: "eyeliner_shape_3",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 4",
      key: "eyeliner_shape_4",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 5",
      key: "eyeliner_shape_5",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 6",
      key: "eyeliner_shape_6",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 7",
      key: "eyeliner_shape_7",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 8",
      key: "eyeliner_shape_8",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 9",
      key: "eyeliner_shape_9",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 10",
      key: "eyeliner_shape_10",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 11",
      key: "eyeliner_shape_11",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 12",
      key: "eyeliner_shape_12",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 13",
      key: "eyeliner_shape_13",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 14",
      key: "eyeliner_shape_14",
      subFeatureId: subFeatureMap["shape"],
    },
    {
      name: "Shape 15",
      key: "eyeliner_shape_15",
      subFeatureId: subFeatureMap["shape"],
    },

    // Lashes Shape Options (Shape 1-14 sesuai gambar)
    {
      name: "Shape 1",
      key: "lashes_shape_1",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 2",
      key: "lashes_shape_2",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 3",
      key: "lashes_shape_3",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 4",
      key: "lashes_shape_4",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 5",
      key: "lashes_shape_5",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 6",
      key: "lashes_shape_6",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 7",
      key: "lashes_shape_7",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 8",
      key: "lashes_shape_8",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 9",
      key: "lashes_shape_9",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 10",
      key: "lashes_shape_10",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 11",
      key: "lashes_shape_11",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 12",
      key: "lashes_shape_12",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 13",
      key: "lashes_shape_13",
      subFeatureId: subFeatureMap["lashes_shape"],
    },
    {
      name: "Shape 14",
      key: "lashes_shape_14",
      subFeatureId: subFeatureMap["lashes_shape"],
    },

    // Eyebrows Each Shape Options (Shape 1-16)
    {
      name: "Shape 1",
      key: "eyebrows_shape_1",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 2",
      key: "eyebrows_shape_2",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 3",
      key: "eyebrows_shape_3",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 4",
      key: "eyebrows_shape_4",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 5",
      key: "eyebrows_shape_5",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 6",
      key: "eyebrows_shape_6",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 7",
      key: "eyebrows_shape_7",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 8",
      key: "eyebrows_shape_8",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 9",
      key: "eyebrows_shape_9",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 10",
      key: "eyebrows_shape_10",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 11",
      key: "eyebrows_shape_11",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 12",
      key: "eyebrows_shape_12",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 13",
      key: "eyebrows_shape_13",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 14",
      key: "eyebrows_shape_14",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 15",
      key: "eyebrows_shape_15",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },
    {
      name: "Shape 16",
      key: "eyebrows_shape_16",
      subFeatureId: subFeatureMap["eyebrows_shape"],
    },

    // Eyebrows Intensity Bar Options
    {
      name: "Low",
      key: "eyebrows_intensity_low",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar"],
    },
    {
      name: "Medium",
      key: "eyebrows_intensity_medium",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar"],
    },
    {
      name: "High",
      key: "eyebrows_intensity_high",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar"],
    },

    // Contour Color Type Options (sesuai hierarki gambar)
    {
      name: "One",
      key: "contour_one",
      subFeatureId: subFeatureMap["contour_color_type"],
    },
    {
      name: "Dual",
      key: "contour_dual",
      subFeatureId: subFeatureMap["contour_color_type"],
    },

    // Contour Shape Options for Color Type One (Shape 1)
    {
      name: "Shape 1",
      key: "contour_shape_one_1",
      subFeatureId: subFeatureMap["contour_shape_one"],
    },

    // Contour Shape Options for Color Type Dual (Shape 2-5)
    {
      name: "Shape 2",
      key: "contour_shape_dual_2",
      subFeatureId: subFeatureMap["contour_shape_dual"],
    },
    {
      name: "Shape 3",
      key: "contour_shape_dual_3",
      subFeatureId: subFeatureMap["contour_shape_dual"],
    },
    {
      name: "Shape 4",
      key: "contour_shape_dual_4",
      subFeatureId: subFeatureMap["contour_shape_dual"],
    },
    {
      name: "Shape 5",
      key: "contour_shape_dual_5",
      subFeatureId: subFeatureMap["contour_shape_dual"],
    },

    // Blush Texture Options (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "blush_shimmer",
      subFeatureId: subFeatureMap["blush_texture"],
    },
    {
      name: "Matte",
      key: "blush_matte",
      subFeatureId: subFeatureMap["blush_texture"],
    },
    {
      name: "Glossy",
      key: "blush_glossy",
      subFeatureId: subFeatureMap["blush_texture"],
    },

    // Blush Shape Options (Shape 1-5)
    {
      name: "Shape 1",
      key: "blush_shape_1",
      subFeatureId: subFeatureMap["blush_shape"],
    },
    {
      name: "Shape 2",
      key: "blush_shape_2",
      subFeatureId: subFeatureMap["blush_shape"],
    },
    {
      name: "Shape 3",
      key: "blush_shape_3",
      subFeatureId: subFeatureMap["blush_shape"],
    },
    {
      name: "Shape 4",
      key: "blush_shape_4",
      subFeatureId: subFeatureMap["blush_shape"],
    },
    {
      name: "Shape 5",
      key: "blush_shape_5",
      subFeatureId: subFeatureMap["blush_shape"],
    },

    // Bronzer Shape Options (Shape 1-5)
    {
      name: "Shape 1",
      key: "bronzer_shape_1",
      subFeatureId: subFeatureMap["bronzer_shape"],
    },
    {
      name: "Shape 2",
      key: "bronzer_shape_2",
      subFeatureId: subFeatureMap["bronzer_shape"],
    },
    {
      name: "Shape 3",
      key: "bronzer_shape_3",
      subFeatureId: subFeatureMap["bronzer_shape"],
    },
    {
      name: "Shape 4",
      key: "bronzer_shape_4",
      subFeatureId: subFeatureMap["bronzer_shape"],
    },
    {
      name: "Shape 5",
      key: "bronzer_shape_5",
      subFeatureId: subFeatureMap["bronzer_shape"],
    },

    // Highlighter Texture Options (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "highlighter_shimmer",
      subFeatureId: subFeatureMap["highlighter_texture"],
    },
    {
      name: "Matte",
      key: "highlighter_matte",
      subFeatureId: subFeatureMap["highlighter_texture"],
    },
    {
      name: "Metallic",
      key: "highlighter_metallic",
      subFeatureId: subFeatureMap["highlighter_texture"],
    },

    // Highlighter Shape Options (Shape 1-4)
    {
      name: "Shape 1",
      key: "highlighter_shape_1",
      subFeatureId: subFeatureMap["highlighter_shape"],
    },
    {
      name: "Shape 2",
      key: "highlighter_shape_2",
      subFeatureId: subFeatureMap["highlighter_shape"],
    },
    {
      name: "Shape 3",
      key: "highlighter_shape_3",
      subFeatureId: subFeatureMap["highlighter_shape"],
    },
    {
      name: "Shape 4",
      key: "highlighter_shape_4",
      subFeatureId: subFeatureMap["highlighter_shape"],
    },

    // Accessories Tryon - Head Options
    // Glasses Shape Options
    {
      name: "Round",
      key: "glasses_round",
      subFeatureId: subFeatureMap["glasses_shape"],
    },
    {
      name: "Square",
      key: "glasses_square",
      subFeatureId: subFeatureMap["glasses_shape"],
    },
    {
      name: "Oval",
      key: "glasses_oval",
      subFeatureId: subFeatureMap["glasses_shape"],
    },

    // Glasses Material Options
    {
      name: "Plastic",
      key: "glasses_plastic",
      subFeatureId: subFeatureMap["glasses_material"],
    },
    {
      name: "Metal",
      key: "glasses_metal",
      subFeatureId: subFeatureMap["glasses_material"],
    },
    {
      name: "Titanium",
      key: "glasses_titanium",
      subFeatureId: subFeatureMap["glasses_material"],
    },

    // Sunglasses Shape Options
    {
      name: "Aviator",
      key: "sunglasses_aviator",
      subFeatureId: subFeatureMap["sunglasses_shape"],
    },
    {
      name: "Wayfarer",
      key: "sunglasses_wayfarer",
      subFeatureId: subFeatureMap["sunglasses_shape"],
    },
    {
      name: "Round",
      key: "sunglasses_round",
      subFeatureId: subFeatureMap["sunglasses_shape"],
    },

    // Sunglasses Material Options
    {
      name: "Plastic",
      key: "sunglasses_plastic",
      subFeatureId: subFeatureMap["sunglasses_material"],
    },
    {
      name: "Metal",
      key: "sunglasses_metal",
      subFeatureId: subFeatureMap["sunglasses_material"],
    },

    // Earrings Shape Options
    {
      name: "Stud",
      key: "earrings_stud",
      subFeatureId: subFeatureMap["earrings_shape"],
    },
    {
      name: "Hoops",
      key: "earrings_hoops",
      subFeatureId: subFeatureMap["earrings_shape"],
    },
    {
      name: "Drop",
      key: "earrings_drop",
      subFeatureId: subFeatureMap["earrings_shape"],
    },

    // Tiaras Occasion Options
    {
      name: "Wedding",
      key: "tiaras_wedding",
      subFeatureId: subFeatureMap["tiaras_occasion"],
    },
    {
      name: "Party",
      key: "tiaras_party",
      subFeatureId: subFeatureMap["tiaras_occasion"],
    },
    {
      name: "Formal",
      key: "tiaras_formal",
      subFeatureId: subFeatureMap["tiaras_occasion"],
    },

    // Tiaras Material Options
    {
      name: "Crystal",
      key: "tiaras_crystal",
      subFeatureId: subFeatureMap["tiaras_material"],
    },
    {
      name: "Pearl",
      key: "tiaras_pearl",
      subFeatureId: subFeatureMap["tiaras_material"],
    },
    {
      name: "Metal",
      key: "tiaras_metal",
      subFeatureId: subFeatureMap["tiaras_material"],
    },

    // Hats Occasion Options
    {
      name: "Casual",
      key: "hats_casual",
      subFeatureId: subFeatureMap["hats_occasion"],
    },
    {
      name: "Formal",
      key: "hats_formal",
      subFeatureId: subFeatureMap["hats_occasion"],
    },
    {
      name: "Beach",
      key: "hats_beach",
      subFeatureId: subFeatureMap["hats_occasion"],
    },

    // Hats Fabric Options
    {
      name: "Cotton",
      key: "hats_cotton",
      subFeatureId: subFeatureMap["hats_fabric"],
    },
    {
      name: "Wool",
      key: "hats_wool",
      subFeatureId: subFeatureMap["hats_fabric"],
    },
    {
      name: "Straw",
      key: "hats_straw",
      subFeatureId: subFeatureMap["hats_fabric"],
    },

    // Head Bands Material Options
    {
      name: "Fabric",
      key: "head_bands_fabric",
      subFeatureId: subFeatureMap["head_bands_material"],
    },
    {
      name: "Plastic",
      key: "head_bands_plastic",
      subFeatureId: subFeatureMap["head_bands_material"],
    },
    {
      name: "Metal",
      key: "head_bands_metal",
      subFeatureId: subFeatureMap["head_bands_material"],
    },

    // Accessories Tryon - Neck Options
    // Scarves Material Options
    {
      name: "Silk",
      key: "scarves_silk",
      subFeatureId: subFeatureMap["scarves_material"],
    },
    {
      name: "Cotton",
      key: "scarves_cotton",
      subFeatureId: subFeatureMap["scarves_material"],
    },
    {
      name: "Wool",
      key: "scarves_wool",
      subFeatureId: subFeatureMap["scarves_material"],
    },

    // Accessories Tryon - Hands Options
    // Watches Shape Options
    {
      name: "Round",
      key: "watches_round",
      subFeatureId: subFeatureMap["watches_shape"],
    },
    {
      name: "Square",
      key: "watches_square",
      subFeatureId: subFeatureMap["watches_shape"],
    },
    {
      name: "Rectangle",
      key: "watches_rectangle",
      subFeatureId: subFeatureMap["watches_shape"],
    },

    // Watches Material Options
    {
      name: "Stainless Steel",
      key: "watches_stainless_steel",
      subFeatureId: subFeatureMap["watches_material"],
    },
    {
      name: "Leather",
      key: "watches_leather",
      subFeatureId: subFeatureMap["watches_material"],
    },
    {
      name: "Gold",
      key: "watches_gold",
      subFeatureId: subFeatureMap["watches_material"],
    },

    // Rings Material Options
    {
      name: "Gold",
      key: "rings_gold",
      subFeatureId: subFeatureMap["rings_material"],
    },
    {
      name: "Silver",
      key: "rings_silver",
      subFeatureId: subFeatureMap["rings_material"],
    },
    {
      name: "Platinum",
      key: "rings_platinum",
      subFeatureId: subFeatureMap["rings_material"],
    },

    // Bracelets Material Options
    {
      name: "Gold",
      key: "bracelets_gold",
      subFeatureId: subFeatureMap["bracelets_material"],
    },
    {
      name: "Silver",
      key: "bracelets_silver",
      subFeatureId: subFeatureMap["bracelets_material"],
    },
    {
      name: "Leather",
      key: "bracelets_leather",
      subFeatureId: subFeatureMap["bracelets_material"],
    },

    // Bangles Material Options
    {
      name: "Gold",
      key: "bangles_gold",
      subFeatureId: subFeatureMap["bangles_material"],
    },
    {
      name: "Silver",
      key: "bangles_silver",
      subFeatureId: subFeatureMap["bangles_material"],
    },
    {
      name: "Plastic",
      key: "bangles_plastic",
      subFeatureId: subFeatureMap["bangles_material"],
    },

    // Accessories Tryon - Nails Options
    // Nail Polish Texture Options
    {
      name: "Matte",
      key: "nail_polish_matte",
      subFeatureId: subFeatureMap["nail_polish_texture"],
    },
    {
      name: "Glossy",
      key: "nail_polish_glossy",
      subFeatureId: subFeatureMap["nail_polish_texture"],
    },
    {
      name: "Shimmer",
      key: "nail_polish_shimmer",
      subFeatureId: subFeatureMap["nail_polish_texture"],
    },

    // Press on Nails Shape Options
    {
      name: "Shape 1",
      key: "press_on_nails_shape_1",
      subFeatureId: subFeatureMap["press_on_nails_shape"],
    },
    {
      name: "Shape 2",
      key: "press_on_nails_shape_2",
      subFeatureId: subFeatureMap["press_on_nails_shape"],
    },
    {
      name: "Shape 3",
      key: "press_on_nails_shape_3",
      subFeatureId: subFeatureMap["press_on_nails_shape"],
    },

    // Find The Look (Makeup) Options (sesuai hierarki gambar)
    // Find The Look (Makeup) - Lip Color Color Type Options
    {
      name: "Single",
      key: "lip_color_single_find",
      subFeatureId: subFeatureMap["lip_color_color_type_find"],
    },
    {
      name: "Dual",
      key: "lip_color_dual_find",
      subFeatureId: subFeatureMap["lip_color_color_type_find"],
    },
    {
      name: "Ombre",
      key: "lip_color_ombre_find",
      subFeatureId: subFeatureMap["lip_color_color_type_find"],
    },

    // Find The Look (Makeup) - Lip Color Texture Options
    {
      name: "Shimmer",
      key: "lip_color_shimmer_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },
    {
      name: "Matte",
      key: "lip_color_matte_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },
    {
      name: "Glossy",
      key: "lip_color_glossy_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },
    {
      name: "Satin",
      key: "lip_color_satin_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },
    {
      name: "Metallic",
      key: "lip_color_metallic_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },
    {
      name: "Sheer",
      key: "lip_color_sheer_find",
      subFeatureId: subFeatureMap["lip_color_texture_find"],
    },

    // Find The Look (Makeup) - Lip Liner Shapes Options
    {
      name: "Shape 1",
      key: "lip_liner_shape_1_find",
      subFeatureId: subFeatureMap["lip_liner_shapes_find"],
    },
    {
      name: "Shape 2",
      key: "lip_liner_shape_2_find",
      subFeatureId: subFeatureMap["lip_liner_shapes_find"],
    },
    {
      name: "Shape 3",
      key: "lip_liner_shape_3_find",
      subFeatureId: subFeatureMap["lip_liner_shapes_find"],
    },
    {
      name: "Shape 4",
      key: "lip_liner_shape_4_find",
      subFeatureId: subFeatureMap["lip_liner_shapes_find"],
    },
    {
      name: "Shape 5",
      key: "lip_liner_shape_5_find",
      subFeatureId: subFeatureMap["lip_liner_shapes_find"],
    },

    // Find The Look (Makeup) - Eye Shadow Texture Options
    {
      name: "Shimmer",
      key: "eye_shadow_shimmer_find",
      subFeatureId: subFeatureMap["eye_shadow_texture_find"],
    },
    {
      name: "Matte",
      key: "eye_shadow_matte_find",
      subFeatureId: subFeatureMap["eye_shadow_texture_find"],
    },
    {
      name: "Metallic",
      key: "eye_shadow_metallic_find",
      subFeatureId: subFeatureMap["eye_shadow_texture_find"],
    },

    // Find The Look (Makeup) - Eye Shadow Color Type Options
    {
      name: "One",
      key: "eye_shadow_one_find",
      subFeatureId: subFeatureMap["eye_shadow_color_type_find"],
    },
    {
      name: "Dual",
      key: "eye_shadow_dual_find",
      subFeatureId: subFeatureMap["eye_shadow_color_type_find"],
    },
    {
      name: "Tri",
      key: "eye_shadow_tri_find",
      subFeatureId: subFeatureMap["eye_shadow_color_type_find"],
    },
    {
      name: "Quad",
      key: "eye_shadow_quad_find",
      subFeatureId: subFeatureMap["eye_shadow_color_type_find"],
    },
    {
      name: "Pents",
      key: "eye_shadow_pents_find",
      subFeatureId: subFeatureMap["eye_shadow_color_type_find"],
    },

    // Find The Look (Makeup) - Eyeliner Shape Options
    {
      name: "Shape 1",
      key: "eyeliner_shape_1_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 2",
      key: "eyeliner_shape_2_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 3",
      key: "eyeliner_shape_3_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 4",
      key: "eyeliner_shape_4_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 5",
      key: "eyeliner_shape_5_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 6",
      key: "eyeliner_shape_6_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 7",
      key: "eyeliner_shape_7_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 8",
      key: "eyeliner_shape_8_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 9",
      key: "eyeliner_shape_9_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 10",
      key: "eyeliner_shape_10_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 11",
      key: "eyeliner_shape_11_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 12",
      key: "eyeliner_shape_12_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 13",
      key: "eyeliner_shape_13_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 14",
      key: "eyeliner_shape_14_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },
    {
      name: "Shape 15",
      key: "eyeliner_shape_15_find",
      subFeatureId: subFeatureMap["eyeliner_shape_find"],
    },

    // Find The Look (Makeup) - Lashes Shape Options
    {
      name: "Shape 1",
      key: "lashes_shape_1_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 2",
      key: "lashes_shape_2_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 3",
      key: "lashes_shape_3_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 4",
      key: "lashes_shape_4_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 5",
      key: "lashes_shape_5_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 6",
      key: "lashes_shape_6_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 7",
      key: "lashes_shape_7_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 8",
      key: "lashes_shape_8_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 9",
      key: "lashes_shape_9_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 10",
      key: "lashes_shape_10_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 11",
      key: "lashes_shape_11_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 12",
      key: "lashes_shape_12_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 13",
      key: "lashes_shape_13_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },
    {
      name: "Shape 14",
      key: "lashes_shape_14_find",
      subFeatureId: subFeatureMap["lashes_shape_find"],
    },

    // Find The Look (Makeup) - Eyebrows Intensity Bar Options
    {
      name: "Low",
      key: "eyebrows_intensity_low_find",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar_find"],
    },
    {
      name: "Medium",
      key: "eyebrows_intensity_medium_find",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar_find"],
    },
    {
      name: "High",
      key: "eyebrows_intensity_high_find",
      subFeatureId: subFeatureMap["eyebrows_intensity_bar_find"],
    },

    // Find The Look (Makeup) - Contour Color Type Options
    {
      name: "One",
      key: "contour_one_find",
      subFeatureId: subFeatureMap["contour_color_type_find"],
    },
    {
      name: "Dual",
      key: "contour_dual_find",
      subFeatureId: subFeatureMap["contour_color_type_find"],
    },

    // Find The Look (Makeup) - Contour Shape Options for Color Type One
    {
      name: "Shape 1",
      key: "contour_shape_one_1_find",
      subFeatureId: subFeatureMap["contour_shape_one_find"],
    },

    // Find The Look (Makeup) - Contour Shape Options for Color Type Dual
    {
      name: "Shape 2",
      key: "contour_shape_dual_2_find",
      subFeatureId: subFeatureMap["contour_shape_dual_find"],
    },
    {
      name: "Shape 3",
      key: "contour_shape_dual_3_find",
      subFeatureId: subFeatureMap["contour_shape_dual_find"],
    },
    {
      name: "Shape 4",
      key: "contour_shape_dual_4_find",
      subFeatureId: subFeatureMap["contour_shape_dual_find"],
    },
    {
      name: "Shape 5",
      key: "contour_shape_dual_5_find",
      subFeatureId: subFeatureMap["contour_shape_dual_find"],
    },

    // Find The Look (Makeup) - Blush Texture Options
    {
      name: "Shimmer",
      key: "blush_shimmer_find",
      subFeatureId: subFeatureMap["blush_texture_find"],
    },
    {
      name: "Matte",
      key: "blush_matte_find",
      subFeatureId: subFeatureMap["blush_texture_find"],
    },
    {
      name: "Glossy",
      key: "blush_glossy_find",
      subFeatureId: subFeatureMap["blush_texture_find"],
    },

    // Find The Look (Makeup) - Blush Shape Options
    {
      name: "Shape 1",
      key: "blush_shape_1_find",
      subFeatureId: subFeatureMap["blush_shape_find"],
    },
    {
      name: "Shape 2",
      key: "blush_shape_2_find",
      subFeatureId: subFeatureMap["blush_shape_find"],
    },
    {
      name: "Shape 3",
      key: "blush_shape_3_find",
      subFeatureId: subFeatureMap["blush_shape_find"],
    },
    {
      name: "Shape 4",
      key: "blush_shape_4_find",
      subFeatureId: subFeatureMap["blush_shape_find"],
    },
    {
      name: "Shape 5",
      key: "blush_shape_5_find",
      subFeatureId: subFeatureMap["blush_shape_find"],
    },

    // Find The Look (Makeup) - Bronzer Shape Options
    {
      name: "Shape 1",
      key: "bronzer_shape_1_find",
      subFeatureId: subFeatureMap["bronzer_shape_find"],
    },
    {
      name: "Shape 2",
      key: "bronzer_shape_2_find",
      subFeatureId: subFeatureMap["bronzer_shape_find"],
    },
    {
      name: "Shape 3",
      key: "bronzer_shape_3_find",
      subFeatureId: subFeatureMap["bronzer_shape_find"],
    },
    {
      name: "Shape 4",
      key: "bronzer_shape_4_find",
      subFeatureId: subFeatureMap["bronzer_shape_find"],
    },
    {
      name: "Shape 5",
      key: "bronzer_shape_5_find",
      subFeatureId: subFeatureMap["bronzer_shape_find"],
    },

    // Find The Look (Makeup) - Highlighter Texture Options
    {
      name: "Shimmer",
      key: "highlighter_shimmer_find",
      subFeatureId: subFeatureMap["highlighter_texture_find"],
    },
    {
      name: "Matte",
      key: "highlighter_matte_find",
      subFeatureId: subFeatureMap["highlighter_texture_find"],
    },
    {
      name: "Metallic",
      key: "highlighter_metallic_find",
      subFeatureId: subFeatureMap["highlighter_texture_find"],
    },

    // Find The Look (Makeup) - Highlighter Shape Options
    {
      name: "Shape 1",
      key: "highlighter_shape_1_find",
      subFeatureId: subFeatureMap["highlighter_shape_find"],
    },
    {
      name: "Shape 2",
      key: "highlighter_shape_2_find",
      subFeatureId: subFeatureMap["highlighter_shape_find"],
    },
    {
      name: "Shape 3",
      key: "highlighter_shape_3_find",
      subFeatureId: subFeatureMap["highlighter_shape_find"],
    },
    {
      name: "Shape 4",
      key: "highlighter_shape_4_find",
      subFeatureId: subFeatureMap["highlighter_shape_find"],
    },
  ];

  await prisma.option.createMany({
    data: optionsData,
    skipDuplicates: true,
  });

  const options = await prisma.option.findMany();
  const optionMap = Object.fromEntries(options.map((o) => [o.key, o.id]));

  // 6. Create Variants (Level 6)
  const variantsData = [
    // Lip Color Color Type Variants (sesuai hierarki gambar)
    {
      name: "Single",
      key: "single_variant",
      optionId: optionMap["single"],
    },
    {
      name: "Dual",
      key: "dual_variant",
      optionId: optionMap["dual"],
    },
    {
      name: "Ombre",
      key: "ombre_variant",
      optionId: optionMap["ombre"],
    },

    // Lip Color Texture Variants (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "shimmer_variant",
      optionId: optionMap["shimmer"],
    },
    {
      name: "Matte",
      key: "matte_variant",
      optionId: optionMap["matte"],
    },
    {
      name: "Glossy",
      key: "glossy_variant",
      optionId: optionMap["glossy"],
    },
    {
      name: "Satin",
      key: "satin_variant",
      optionId: optionMap["satin"],
    },
    {
      name: "Metallic",
      key: "metallic_variant",
      optionId: optionMap["metallic"],
    },
    {
      name: "Sheer",
      key: "sheer_variant",
      optionId: optionMap["sheer"],
    },

    // Lip Liner Shapes Variants (sesuai hierarki gambar)
    {
      name: "Shape 1",
      key: "shape_1_variant",
      optionId: optionMap["shape_1"],
    },
    {
      name: "Shape 2",
      key: "shape_2_variant",
      optionId: optionMap["shape_2"],
    },
    {
      name: "Shape 3",
      key: "shape_3_variant",
      optionId: optionMap["shape_3"],
    },
    {
      name: "Shape 4",
      key: "shape_4_variant",
      optionId: optionMap["shape_4"],
    },
    {
      name: "Shape 5",
      key: "shape_5_variant",
      optionId: optionMap["shape_5"],
    },

    // Eye Shadow Texture Variants (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "eye_shadow_shimmer_variant",
      optionId: optionMap["eye_shadow_shimmer"],
    },
    {
      name: "Matte",
      key: "eye_shadow_matte_variant",
      optionId: optionMap["eye_shadow_matte"],
    },
    {
      name: "Metallic",
      key: "eye_shadow_metallic_variant",
      optionId: optionMap["eye_shadow_metallic"],
    },

    // Eye Shadow Color Type Variants (sesuai hierarki gambar)
    {
      name: "One",
      key: "one_variant",
      optionId: optionMap["one"],
    },
    {
      name: "Dual",
      key: "dual_eye_variant",
      optionId: optionMap["dual_eye"],
    },
    {
      name: "Tri",
      key: "tri_variant",
      optionId: optionMap["tri"],
    },
    {
      name: "Quad",
      key: "quad_variant",
      optionId: optionMap["quad"],
    },
    {
      name: "Penta",
      key: "penta_variant",
      optionId: optionMap["penta"],
    },

    // Eye Shadow Shape Variants - Color Type One (Shape 1-4)
    {
      name: "Shape 1",
      key: "eye_shape_one_1_variant",
      optionId: optionMap["one"],
    },
    {
      name: "Shape 2",
      key: "eye_shape_one_2_variant",
      optionId: optionMap["one"],
    },
    {
      name: "Shape 3",
      key: "eye_shape_one_3_variant",
      optionId: optionMap["one"],
    },
    {
      name: "Shape 4",
      key: "eye_shape_one_4_variant",
      optionId: optionMap["one"],
    },

    // Eye Shadow Shape Variants - Color Type Dual (Shape 5-8)
    {
      name: "Shape 5",
      key: "eye_shape_dual_5_variant",
      optionId: optionMap["dual_eye"],
    },
    {
      name: "Shape 6",
      key: "eye_shape_dual_6_variant",
      optionId: optionMap["dual_eye"],
    },
    {
      name: "Shape 7",
      key: "eye_shape_dual_7_variant",
      optionId: optionMap["dual_eye"],
    },
    {
      name: "Shape 8",
      key: "eye_shape_dual_8_variant",
      optionId: optionMap["dual_eye"],
    },

    // Eye Shadow Shape Variants - Color Type Tri (Shape 9-12)
    {
      name: "Shape 9",
      key: "eye_shape_tri_9_variant",
      optionId: optionMap["tri"],
    },
    {
      name: "Shape 10",
      key: "eye_shape_tri_10_variant",
      optionId: optionMap["tri"],
    },
    {
      name: "Shape 11",
      key: "eye_shape_tri_11_variant",
      optionId: optionMap["tri"],
    },
    {
      name: "Shape 12",
      key: "eye_shape_tri_12_variant",
      optionId: optionMap["tri"],
    },

    // Eye Shadow Shape Variants - Color Type Quad (Shape 13-16)
    {
      name: "Shape 13",
      key: "eye_shape_quad_13_variant",
      optionId: optionMap["quad"],
    },
    {
      name: "Shape 14",
      key: "eye_shape_quad_14_variant",
      optionId: optionMap["quad"],
    },
    {
      name: "Shape 15",
      key: "eye_shape_quad_15_variant",
      optionId: optionMap["quad"],
    },
    {
      name: "Shape 16",
      key: "eye_shape_quad_16_variant",
      optionId: optionMap["quad"],
    },

    // Eye Shadow Shape Variants - Color Type Penta (Shape 17-19)
    {
      name: "Shape 17",
      key: "eye_shape_penta_17_variant",
      optionId: optionMap["penta"],
    },
    {
      name: "Shape 18",
      key: "eye_shape_penta_18_variant",
      optionId: optionMap["penta"],
    },
    {
      name: "Shape 19",
      key: "eye_shape_penta_19_variant",
      optionId: optionMap["penta"],
    },

    // Contour Color Type Variants (sesuai hierarki gambar)
    {
      name: "One",
      key: "contour_one_variant",
      optionId: optionMap["contour_one"],
    },
    {
      name: "Dual",
      key: "contour_dual_variant",
      optionId: optionMap["contour_dual"],
    },

    // Contour Shape Variants for Color Type One (Shape 1)
    {
      name: "Shape 1",
      key: "contour_shape_one_1_variant",
      optionId: optionMap["contour_shape_one_1"],
    },

    // Contour Shape Variants for Color Type Dual (Shape 2-5)
    {
      name: "Shape 2",
      key: "contour_shape_dual_2_variant",
      optionId: optionMap["contour_shape_dual_2"],
    },
    {
      name: "Shape 3",
      key: "contour_shape_dual_3_variant",
      optionId: optionMap["contour_shape_dual_3"],
    },
    {
      name: "Shape 4",
      key: "contour_shape_dual_4_variant",
      optionId: optionMap["contour_shape_dual_4"],
    },
    {
      name: "Shape 5",
      key: "contour_shape_dual_5_variant",
      optionId: optionMap["contour_shape_dual_5"],
    },

    // Blush Texture Variants (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "blush_shimmer_variant",
      optionId: optionMap["blush_shimmer"],
    },
    {
      name: "Matte",
      key: "blush_matte_variant",
      optionId: optionMap["blush_matte"],
    },
    {
      name: "Glossy",
      key: "blush_glossy_variant",
      optionId: optionMap["blush_glossy"],
    },

    // Blush Shape Variants (sesuai hierarki gambar)
    {
      name: "Shape 1",
      key: "blush_shape_1_variant",
      optionId: optionMap["blush_shape_1"],
    },
    {
      name: "Shape 2",
      key: "blush_shape_2_variant",
      optionId: optionMap["blush_shape_2"],
    },
    {
      name: "Shape 3",
      key: "blush_shape_3_variant",
      optionId: optionMap["blush_shape_3"],
    },
    {
      name: "Shape 4",
      key: "blush_shape_4_variant",
      optionId: optionMap["blush_shape_4"],
    },
    {
      name: "Shape 5",
      key: "blush_shape_5_variant",
      optionId: optionMap["blush_shape_5"],
    },

    // Bronzer Shape Variants (sesuai hierarki gambar)
    {
      name: "Shape 1",
      key: "bronzer_shape_1_variant",
      optionId: optionMap["bronzer_shape_1"],
    },
    {
      name: "Shape 2",
      key: "bronzer_shape_2_variant",
      optionId: optionMap["bronzer_shape_2"],
    },
    {
      name: "Shape 3",
      key: "bronzer_shape_3_variant",
      optionId: optionMap["bronzer_shape_3"],
    },
    {
      name: "Shape 4",
      key: "bronzer_shape_4_variant",
      optionId: optionMap["bronzer_shape_4"],
    },
    {
      name: "Shape 5",
      key: "bronzer_shape_5_variant",
      optionId: optionMap["bronzer_shape_5"],
    },

    // Highlighter Texture Variants (sesuai hierarki gambar)
    {
      name: "Shimmer",
      key: "highlighter_shimmer_variant",
      optionId: optionMap["highlighter_shimmer"],
    },
    {
      name: "Matte",
      key: "highlighter_matte_variant",
      optionId: optionMap["highlighter_matte"],
    },
    {
      name: "Metallic",
      key: "highlighter_metallic_variant",
      optionId: optionMap["highlighter_metallic"],
    },

    // Highlighter Shape Variants (sesuai hierarki gambar)
    {
      name: "Shape 1",
      key: "highlighter_shape_1_variant",
      optionId: optionMap["highlighter_shape_1"],
    },
    {
      name: "Shape 2",
      key: "highlighter_shape_2_variant",
      optionId: optionMap["highlighter_shape_2"],
    },
    {
      name: "Shape 3",
      key: "highlighter_shape_3_variant",
      optionId: optionMap["highlighter_shape_3"],
    },
    {
      name: "Shape 4",
      key: "highlighter_shape_4_variant",
      optionId: optionMap["highlighter_shape_4"],
    },

    // Lashes Shape Variants
    {
      name: "Shape 1",
      key: "lashes_shape_1_variant",
      optionId: optionMap["lashes_shape_1"],
    },
    {
      name: "Shape 2",
      key: "lashes_shape_2_variant",
      optionId: optionMap["lashes_shape_2"],
    },
    {
      name: "Shape 3",
      key: "lashes_shape_3_variant",
      optionId: optionMap["lashes_shape_3"],
    },
    {
      name: "Shape 4",
      key: "lashes_shape_4_variant",
      optionId: optionMap["lashes_shape_4"],
    },
    {
      name: "Shape 5",
      key: "lashes_shape_5_variant",
      optionId: optionMap["lashes_shape_5"],
    },
    {
      name: "Shape 6",
      key: "lashes_shape_6_variant",
      optionId: optionMap["lashes_shape_6"],
    },
    {
      name: "Shape 7",
      key: "lashes_shape_7_variant",
      optionId: optionMap["lashes_shape_7"],
    },
    {
      name: "Shape 8",
      key: "lashes_shape_8_variant",
      optionId: optionMap["lashes_shape_8"],
    },
    {
      name: "Shape 9",
      key: "lashes_shape_9_variant",
      optionId: optionMap["lashes_shape_9"],
    },
    {
      name: "Shape 10",
      key: "lashes_shape_10_variant",
      optionId: optionMap["lashes_shape_10"],
    },
    {
      name: "Shape 11",
      key: "lashes_shape_11_variant",
      optionId: optionMap["lashes_shape_11"],
    },
    {
      name: "Shape 12",
      key: "lashes_shape_12_variant",
      optionId: optionMap["lashes_shape_12"],
    },
    {
      name: "Shape 13",
      key: "lashes_shape_13_variant",
      optionId: optionMap["lashes_shape_13"],
    },
    {
      name: "Shape 14",
      key: "lashes_shape_14_variant",
      optionId: optionMap["lashes_shape_14"],
    },

    // Eyebrows Shape Variants
    {
      name: "Shape 1",
      key: "eyebrows_shape_1_variant",
      optionId: optionMap["eyebrows_shape_1"],
    },
    {
      name: "Shape 2",
      key: "eyebrows_shape_2_variant",
      optionId: optionMap["eyebrows_shape_2"],
    },
    {
      name: "Shape 3",
      key: "eyebrows_shape_3_variant",
      optionId: optionMap["eyebrows_shape_3"],
    },
    {
      name: "Shape 4",
      key: "eyebrows_shape_4_variant",
      optionId: optionMap["eyebrows_shape_4"],
    },
    {
      name: "Shape 5",
      key: "eyebrows_shape_5_variant",
      optionId: optionMap["eyebrows_shape_5"],
    },
    {
      name: "Shape 6",
      key: "eyebrows_shape_6_variant",
      optionId: optionMap["eyebrows_shape_6"],
    },
    {
      name: "Shape 7",
      key: "eyebrows_shape_7_variant",
      optionId: optionMap["eyebrows_shape_7"],
    },
    {
      name: "Shape 8",
      key: "eyebrows_shape_8_variant",
      optionId: optionMap["eyebrows_shape_8"],
    },
    {
      name: "Shape 9",
      key: "eyebrows_shape_9_variant",
      optionId: optionMap["eyebrows_shape_9"],
    },
    {
      name: "Shape 10",
      key: "eyebrows_shape_10_variant",
      optionId: optionMap["eyebrows_shape_10"],
    },
    {
      name: "Shape 11",
      key: "eyebrows_shape_11_variant",
      optionId: optionMap["eyebrows_shape_11"],
    },
    {
      name: "Shape 12",
      key: "eyebrows_shape_12_variant",
      optionId: optionMap["eyebrows_shape_12"],
    },
    {
      name: "Shape 13",
      key: "eyebrows_shape_13_variant",
      optionId: optionMap["eyebrows_shape_13"],
    },
    {
      name: "Shape 14",
      key: "eyebrows_shape_14_variant",
      optionId: optionMap["eyebrows_shape_14"],
    },
    {
      name: "Shape 15",
      key: "eyebrows_shape_15_variant",
      optionId: optionMap["eyebrows_shape_15"],
    },
    {
      name: "Shape 16",
      key: "eyebrows_shape_16_variant",
      optionId: optionMap["eyebrows_shape_16"],
    },

    // Eyebrows Intensity Bar Variants
    {
      name: "Low",
      key: "eyebrows_intensity_low_variant",
      optionId: optionMap["eyebrows_intensity_low"],
    },
    {
      name: "Medium",
      key: "eyebrows_intensity_medium_variant",
      optionId: optionMap["eyebrows_intensity_medium"],
    },
    {
      name: "High",
      key: "eyebrows_intensity_high_variant",
      optionId: optionMap["eyebrows_intensity_high"],
    },
  ];

  await prisma.variant.createMany({
    data: variantsData,
    skipDuplicates: true,
  });

  // 7. Create Service Plans
  const [
    FreemiumPlan,
    MixNMatchPlan,
    BasicPaidPlan,
    SkinAnalysisPlan,
    SkinAnalysisHalfAnnualPlan,
    AnnualPremiumPlan,
  ] = await Promise.all([
    prisma.servicePlan.upsert({
      where: { name: "Freemium" },
      update: {},
      create: {
        name: "Freemium",
        number: 1,
        description: "Free package with self onboarding - 2 weeks duration",
        price: 0,
        requestLimit: 1000,
        packageType: "FREEMIUM",
        duration: 14,
        durationType: "DAYS",
        maxAdmins: 1,
        maxSKUs: 10,
        maxTryons: 1000,
        languages: ["English"],
        cycleType: "ONE_TIME",
        resetFrequency: "NEVER",
        isAddonEnabled: false,
      },
    }),
    prisma.servicePlan.upsert({
      where: { name: "Mix'nMatch" },
      update: {},
      create: {
        name: "Mix'nMatch",
        number: 2,
        description: "Basic paid monthly package with limited features",
        price: 1000,
        requestLimit: 5000,
        packageType: "MIX_N_MATCH",
        duration: 30,
        durationType: "DAYS",
        maxAdmins: 3,
        maxSKUs: 50,
        maxTryons: 5000,
        languages: ["English", "Arabic"],
        cycleType: "MONTHLY",
        resetFrequency: "MONTHLY",
        isAddonEnabled: true,
        addonPrice: 100,
      },
    }),
    prisma.servicePlan.upsert({
      where: { name: "Basic Paid" },
      update: {},
      create: {
        name: "Basic Paid",
        number: 3,
        description: "Monthly package with all makeup and accessories VTO",
        price: 5000,
        requestLimit: 10000,
        packageType: "BASIC_PAID",
        duration: 30,
        durationType: "DAYS",
        maxAdmins: 4,
        maxSKUs: 100,
        maxTryons: 10000,
        languages: ["English"],
        cycleType: "MONTHLY",
        resetFrequency: "MONTHLY",
        isAddonEnabled: true,
        addonPrice: 100,
      },
    }),
    prisma.servicePlan.upsert({
      where: { name: "Skin Analysis & Simulation" },
      update: {},
      create: {
        name: "Skin Analysis & Simulation",
        number: 4,
        description: "Monthly package for skin analysis and simulation",
        price: 3000,
        requestLimit: 1000,
        packageType: "SKIN_ANALYSIS_SIMULATION",
        duration: 30,
        durationType: "DAYS",
        maxAdmins: 4,
        maxSKUs: 50,
        maxAnalysis: 1000,
        maxSimulations: 1000,
        maxLicenses: 1,
        maxRecommendations: 3,
        languages: ["English"],
        cycleType: "MONTHLY",
        resetFrequency: "MONTHLY",
        isAddonEnabled: true,
        addonPrice: 100,
      },
    }),
    prisma.servicePlan.upsert({
      where: { name: "Skin Analysis & Simulation Half Annual" },
      update: {},
      create: {
        name: "Skin Analysis & Simulation Half Annual",
        number: 5,
        description: "Half annual package for skin analysis and simulation",
        price: 10000,
        requestLimit: 10000,
        packageType: "SKIN_ANALYSIS_SIMULATION_HALF_ANNUAL",
        duration: 180,
        durationType: "DAYS",
        maxAdmins: -1, // Unlimited
        maxSKUs: 250,
        maxAnalysis: 10000,
        maxSimulations: 10000,
        maxLicenses: 2,
        maxRecommendations: 10,
        languages: ["English", "Arabic"],
        cycleType: "HALF_ANNUAL",
        resetFrequency: "HALF_ANNUAL",
        isAddonEnabled: true,
        addonPrice: 100,
      },
    }),
    prisma.servicePlan.upsert({
      where: { name: "Annual Premium" },
      update: {},
      create: {
        name: "Annual Premium",
        number: 6,
        description: "Annual premium package with all features",
        price: 25000,
        requestLimit: 10000,
        packageType: "ANNUAL_PREMIUM",
        duration: 365,
        durationType: "DAYS",
        maxAdmins: -1, // Unlimited
        maxSKUs: 100,
        maxTryons: 1000,
        languages: ["English", "Arabic"],
        cycleType: "ANNUAL",
        resetFrequency: "ANNUAL",
        isAddonEnabled: true,
        addonPrice: 100,
      },
    }),
  ]);

  // 8. Create PlanFeatureGroup entries with different configurations per plan
  const groupKeys = groups.map((g) => g.key);

  // Freemium Plan - Basic features only
  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: FreemiumPlan.id,
        groupId: groups.find((g) => g.key === "makeup_tryon").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSKUs: 10,
      maxTryons: 1000,
    },
    create: {
      planId: FreemiumPlan.id,
      groupId: groups.find((g) => g.key === "makeup_tryon").id,
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSKUs: 10,
      maxTryons: 1000,
    },
  });

  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: FreemiumPlan.id,
        groupId: groups.find((g) => g.key === "accessories_tryon").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSKUs: 10,
      maxTryons: 1000,
    },
    create: {
      planId: FreemiumPlan.id,
      groupId: groups.find((g) => g.key === "accessories_tryon").id,
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSKUs: 10,
      maxTryons: 1000,
    },
  });

  // Mix'nMatch Plan - Limited features (Mix'n Match group only)
  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: MixNMatchPlan.id,
        groupId: groups.find((g) => g.key === "mix_n_match").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 5000,
      isUnlimited: false,
      maxSKUs: 50,
      maxTryons: 5000,
    },
    create: {
      planId: MixNMatchPlan.id,
      groupId: groups.find((g) => g.key === "mix_n_match").id,
      isEnabled: true,
      requestLimit: 5000,
      isUnlimited: false,
      maxSKUs: 50,
      maxTryons: 5000,
    },
  });

  // Mix'nMatch Plan - Hanya fitur yang enabled yang dibuat
  // Tidak perlu membuat fitur group yang disabled

  // Basic Paid Plan - All makeup and accessories
  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: BasicPaidPlan.id,
        groupId: groups.find((g) => g.key === "makeup_tryon").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSKUs: 100,
      maxTryons: 10000,
    },
    create: {
      planId: BasicPaidPlan.id,
      groupId: groups.find((g) => g.key === "makeup_tryon").id,
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSKUs: 100,
      maxTryons: 10000,
    },
  });

  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: BasicPaidPlan.id,
        groupId: groups.find((g) => g.key === "accessories_tryon").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSKUs: 100,
      maxTryons: 10000,
    },
    create: {
      planId: BasicPaidPlan.id,
      groupId: groups.find((g) => g.key === "accessories_tryon").id,
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSKUs: 100,
      maxTryons: 10000,
    },
  });

  // Skin Analysis & Simulation Plan - Only skin features, no try-on
  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: SkinAnalysisPlan.id,
        groupId: groups.find((g) => g.key === "skin_analysis").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxAnalysis: 1000,
      maxLicenses: 1,
      maxRecommendations: 3,
      maxSKUs: 50,
    },
    create: {
      planId: SkinAnalysisPlan.id,
      groupId: groups.find((g) => g.key === "skin_analysis").id,
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxAnalysis: 1000,
      maxLicenses: 1,
      maxRecommendations: 3,
      maxSKUs: 50,
    },
  });

  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: SkinAnalysisPlan.id,
        groupId: groups.find((g) => g.key === "skin_simulation").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSimulations: 1000,
      maxLicenses: 1,
      maxRecommendations: 3,
      maxSKUs: 25,
    },
    create: {
      planId: SkinAnalysisPlan.id,
      groupId: groups.find((g) => g.key === "skin_simulation").id,
      isEnabled: true,
      requestLimit: 1000,
      isUnlimited: false,
      maxSimulations: 1000,
      maxLicenses: 1,
      maxRecommendations: 3,
      maxSKUs: 25,
    },
  });

  // Skin Analysis Plan - Hanya fitur yang enabled yang dibuat
  // Tidak perlu membuat fitur group yang disabled

  // Skin Analysis & Simulation Half Annual Plan - Only skin features, no try-on
  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: SkinAnalysisHalfAnnualPlan.id,
        groupId: groups.find((g) => g.key === "skin_analysis").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxAnalysis: 10000,
      maxLicenses: 2,
      maxRecommendations: 10,
      maxSKUs: 250,
    },
    create: {
      planId: SkinAnalysisHalfAnnualPlan.id,
      groupId: groups.find((g) => g.key === "skin_analysis").id,
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxAnalysis: 10000,
      maxLicenses: 2,
      maxRecommendations: 10,
      maxSKUs: 250,
    },
  });

  await prisma.planFeatureGroup.upsert({
    where: {
      planId_groupId: {
        planId: SkinAnalysisHalfAnnualPlan.id,
        groupId: groups.find((g) => g.key === "skin_simulation").id,
      },
    },
    update: {
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSimulations: 10000,
      maxLicenses: 2,
      maxRecommendations: 10,
      maxSKUs: 100,
    },
    create: {
      planId: SkinAnalysisHalfAnnualPlan.id,
      groupId: groups.find((g) => g.key === "skin_simulation").id,
      isEnabled: true,
      requestLimit: 10000,
      isUnlimited: false,
      maxSimulations: 10000,
      maxLicenses: 2,
      maxRecommendations: 10,
      maxSKUs: 100,
    },
  });

  // Skin Analysis Half Annual Plan - Hanya fitur yang enabled yang dibuat
  // Tidak perlu membuat fitur group yang disabled

  // Annual Premium Plan - All features with specific limits per group
  const annualPremiumGroups = [
    // Face Analyzer
    {
      groupId: groups.find((g) => g.key === "face_analyzer").id,
      maxAnalysis: 10000,
      maxLicenses: 1,
      maxRecommendations: 5,
      maxSKUs: 100,
    },
    // Personality Finder
    {
      groupId: groups.find((g) => g.key === "personality_finder").id,
      maxAnalysis: 10000,
      maxLicenses: 1,
      maxRecommendations: 5,
      maxSKUs: 100,
    },
    // Shop The Look
    {
      groupId: groups.find((g) => g.key === "shop_the_look").id,
      maxTryons: 1000,
      maxSKUs: 5,
      maxLooks: 50,
    },
    // Find The Look (Makeup)
    {
      groupId: groups.find((g) => g.key === "find_the_look_makeup").id,
      maxTryons: 1000,
      maxSKUs: 50,
      maxUniqueUsers: 1000,
    },
    // Find The Look (Accessories)
    {
      groupId: groups.find((g) => g.key === "find_the_look_accessories").id,
      maxTryons: 1000,
      maxSKUs: 50,
      maxUniqueUsers: 1000,
    },
    // Smart Beauty Mirror
    {
      groupId: groups.find((g) => g.key === "smart_beauty_mirror").id,
      maxTryons: 1000,
      maxSKUs: 100,
    },
    // Makeup Try-on (unlimited)
    {
      groupId: groups.find((g) => g.key === "makeup_tryon").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
    // Accessories Try-on (unlimited)
    {
      groupId: groups.find((g) => g.key === "accessories_tryon").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
    // Mix'n Match (unlimited)
    {
      groupId: groups.find((g) => g.key === "mix_n_match").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
    // Skin Tone Finder (unlimited)
    {
      groupId: groups.find((g) => g.key === "skin_tone_finder").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
    // Skin Analysis (unlimited)
    {
      groupId: groups.find((g) => g.key === "skin_analysis").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
    // Skin Simulation (unlimited)
    {
      groupId: groups.find((g) => g.key === "skin_simulation").id,
      isUnlimited: true,
      maxSKUs: 100,
    },
  ];

  for (const groupConfig of annualPremiumGroups) {
    await prisma.planFeatureGroup.upsert({
      where: {
        planId_groupId: {
          planId: AnnualPremiumPlan.id,
          groupId: groupConfig.groupId,
        },
      },
      update: {
        isEnabled: true,
        requestLimit: null,
        isUnlimited: groupConfig.isUnlimited || false,
        maxSKUs: groupConfig.maxSKUs,
        maxTryons: groupConfig.maxTryons,
        maxAnalysis: groupConfig.maxAnalysis,
        maxLicenses: groupConfig.maxLicenses,
        maxRecommendations: groupConfig.maxRecommendations,
        maxLooks: groupConfig.maxLooks,
        maxUniqueUsers: groupConfig.maxUniqueUsers,
      },
      create: {
        planId: AnnualPremiumPlan.id,
        groupId: groupConfig.groupId,
        isEnabled: true,
        requestLimit: null,
        isUnlimited: groupConfig.isUnlimited || false,
        maxSKUs: groupConfig.maxSKUs,
        maxTryons: groupConfig.maxTryons,
        maxAnalysis: groupConfig.maxAnalysis,
        maxLicenses: groupConfig.maxLicenses,
        maxRecommendations: groupConfig.maxRecommendations,
        maxLooks: groupConfig.maxLooks,
        maxUniqueUsers: groupConfig.maxUniqueUsers,
      },
    });
  }

  // 9. Create Add-ons for plans that support them
  const addonsData = [
    // Business Insights Add-on
    {
      planId: MixNMatchPlan.id,
      name: "Business Insights",
      key: "business_insights",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Before & After",
      key: "before_after",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Upload Image/Video",
      key: "upload_media",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Share Image/Video",
      key: "share_media",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Reset",
      key: "reset",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Video Recording",
      key: "video_recording",
      price: 100,
      isEnabled: true,
    },
    {
      planId: MixNMatchPlan.id,
      name: "Rotate Camera",
      key: "rotate_camera",
      price: 100,
      isEnabled: true,
    },
    // Basic Paid Plan Add-ons
    {
      planId: BasicPaidPlan.id,
      name: "Business Insights",
      key: "business_insights_basic",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Before & After",
      key: "before_after_basic",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Upload Image/Video/Model",
      key: "upload_media_model",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Share Image/Video",
      key: "share_media_basic",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Reset",
      key: "reset_basic",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Video Recording",
      key: "video_recording_basic",
      price: 100,
      isEnabled: true,
    },
    {
      planId: BasicPaidPlan.id,
      name: "Rotate Camera",
      key: "rotate_camera_basic",
      price: 100,
      isEnabled: true,
    },
    // Skin Analysis Add-ons
    {
      planId: SkinAnalysisPlan.id,
      name: "Business Insights",
      key: "business_insights_skin",
      price: 100,
      isEnabled: true,
    },
    {
      planId: SkinAnalysisPlan.id,
      name: "Rotate Camera",
      key: "rotate_camera_skin",
      price: 100,
      isEnabled: true,
    },
    // Skin Analysis Half Annual Add-ons
    {
      planId: SkinAnalysisHalfAnnualPlan.id,
      name: "Business Insights",
      key: "business_insights_skin_half",
      price: 100,
      isEnabled: true,
    },
    {
      planId: SkinAnalysisHalfAnnualPlan.id,
      name: "Rotate Camera",
      key: "rotate_camera_skin_half",
      price: 100,
      isEnabled: true,
    },
    // Annual Premium Add-ons
    {
      planId: AnnualPremiumPlan.id,
      name: "Business Insights",
      key: "business_insights_annual",
      price: 100,
      isEnabled: true,
    },
  ];

  await prisma.planAddon.createMany({
    data: addonsData,
    skipDuplicates: true,
  });

  // === SEED TEAM & TEAMUSER ===
  // Create one team for the main brand (BEFORE subscription creation)
  const mainBrand = await prisma.brand.findFirst({
    where: { userId: brandUser.id },
  });
  const team = await prisma.team.create({
    data: {
      name: "Brand Main Team",
      slug: "brand-main-team",
      description: "Main team for the main brand",
      brandId: mainBrand?.id,
      members: {
        create: [
          { userId: brandUser.id, role: "OWNER" },
          { userId: adminUser.id, role: "ADMIN" },
        ],
      },
    },
    include: { members: true },
  });

  // === SEED SUBSCRIPTIONS FOR BRANDS ===
  // Get all brands
  const allBrands = await prisma.brand.findMany({
    include: { user: true },
  });

  // Create subscriptions for each brand with new plans
  for (const brand of allBrands) {
    // Assign different plans to different brands
    let planToUse;
    if (brand.name === "Luna Skincare") {
      planToUse = FreemiumPlan;
    } else if (brand.name === "Bloom Cosmetics") {
      planToUse = MixNMatchPlan;
    } else if (brand.name === "Glow Essentials") {
      planToUse = BasicPaidPlan;
    } else if (brand.name === "Radiant Beauty") {
      planToUse = SkinAnalysisPlan;
    } else if (brand.name === "Pure Harmony") {
      planToUse = AnnualPremiumPlan;
    } else {
      planToUse = FreemiumPlan; // Default plan
    }

    // Calculate end date based on plan duration
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + planToUse.duration);

    // Create subscription for this brand
    // For Luna Skincare (main brand), use team subscription
    const isMainBrand = brand.name === "Luna Skincare";
    await prisma.subscription.create({
      data: {
        userId: brand.userId,
        teamId: isMainBrand ? team.id : null, // Team subscription for main brand only
        planId: planToUse.id,
        status: "ACTIVE",
        startDate: new Date(),
        endDate: endDate,
        currentUsage: 0,
        requestLimit: planToUse.requestLimit || 1000,
        currentSKUs: 0,
        currentTryons: 0,
        currentAnalysis: 0,
        currentSimulations: 0,
        isTrial: planToUse.packageType === "FREEMIUM",
        trialEndDate: planToUse.packageType === "FREEMIUM" ? endDate : null,
        goLiveDate: planToUse.packageType === "FREEMIUM" ? null : null,
      },
    });

    console.log(
      `Created subscription for ${brand.name} with plan ${planToUse.name}`,
    );
  }

  // === CREATE ADDITIONAL TEAMS FOR OTHER BRANDS ===
  const otherBrands = await prisma.brand.findMany({
    where: {
      name: { not: "Luna Skincare" },
      userId: { not: brandUser.id },
    },
    include: { user: true },
  });

  // === CREATE SECOND TEAM FOR LUNA SKINCARE ===
  const lunaSkincare = await prisma.brand.findFirst({
    where: { name: "Luna Skincare" },
    include: { user: true },
  });

  if (lunaSkincare) {
    // Create second team for Luna Skincare
    const lunaSecondTeam = await prisma.team.create({
      data: {
        name: "Luna Skincare Marketing Team",
        slug: "luna-skincare-marketing-team",
        description: "Marketing team for Luna Skincare brand",
        brandId: lunaSkincare.id,
        members: {
          create: [{ userId: lunaSkincare.userId, role: "OWNER" }],
        },
      },
      include: { members: true },
    });

    // Create subscription for second team
    const basicPaidPlan = await prisma.servicePlan.findFirst({
      where: { name: "Basic Paid Plan" },
    });

    if (basicPaidPlan) {
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + basicPaidPlan.duration);

      await prisma.subscription.create({
        data: {
          userId: lunaSkincare.userId,
          teamId: lunaSecondTeam.id,
          planId: basicPaidPlan.id,
          status: "ACTIVE",
          startDate: new Date(),
          endDate: endDate,
          currentUsage: 0,
          requestLimit: basicPaidPlan.requestLimit || 1000,
          currentSKUs: 0,
          currentTryons: 0,
          currentAnalysis: 0,
          currentSimulations: 0,
          isTrial: false,
        },
      });

      console.log(`Created second team and subscription for Luna Skincare`);
    }
  }

  const additionalTeams = [];
  for (const brand of otherBrands) {
    const additionalTeam = await prisma.team.create({
      data: {
        name: `${brand.name} Team`,
        slug: `${brand.name.toLowerCase().replace(/\s+/g, "-")}-team`,
        description: `Team for ${brand.name}`,
        brandId: brand.id,
        members: {
          create: [{ userId: brand.userId, role: "OWNER" }],
        },
      },
      include: { members: true },
    });
    additionalTeams.push(additionalTeam);

    // Update subscription to use team subscription
    await prisma.subscription.updateMany({
      where: {
        userId: brand.userId,
        teamId: null, // Only update individual subscriptions
      },
      data: {
        teamId: additionalTeam.id,
      },
    });

    console.log(
      `Updated subscription for ${brand.name} to use team subscription`,
    );
  }

  // === SEED AUDIT LOG ===
  await prisma.auditLog.createMany({
    data: [
      {
        userId: brandUser.id,
        teamId: team.id,
        action: "USER_CREATED",
        description: "Brand user created and joined the main team",
        ipAddress: "127.0.0.1",
        userAgent: "SeederScript/1.0",
      },
      {
        userId: adminUser.id,
        teamId: team.id,
        action: "USER_ADDED_TO_TEAM",
        description: "Admin added to the main brand team as ADMIN",
        ipAddress: "127.0.0.1",
        userAgent: "SeederScript/1.0",
      },
    ],
  });

  // === SEED PERMISSION ===
  await prisma.permission.createMany({
    data: [
      // OWNER (brandUser) dapat semua
      {
        teamId: team.id,
        userId: brandUser.id,
        key: "EDIT_PRODUCT",
        granted: true,
      },
      {
        teamId: team.id,
        userId: brandUser.id,
        key: "VIEW_BILLING",
        granted: true,
      },
      {
        teamId: team.id,
        userId: brandUser.id,
        key: "MANAGE_TEAM",
        granted: true,
      },
      // ADMIN (adminUser) dapat sebagian
      {
        teamId: team.id,
        userId: adminUser.id,
        key: "EDIT_PRODUCT",
        granted: true,
      },
      {
        teamId: team.id,
        userId: adminUser.id,
        key: "VIEW_BILLING",
        granted: true,
      },
      {
        teamId: team.id,
        userId: adminUser.id,
        key: "MANAGE_TEAM",
        granted: false,
      },
    ],
  });

  // Seeder untuk SSO Google
  await prisma.ssoProviderSetting.upsert({
    where: { provider: "google" },
    update: {
      clientId:
        "757040592932-l4pkgkqptvqb4fmmpi1rdfn4orad4acf.apps.googleusercontent.com",
      clientSecret: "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",
      isEnabled: true,
    },
    create: {
      provider: "google",
      clientId:
        "757040592932-l4pkgkqptvqb4fmmpi1rdfn4orad4acf.apps.googleusercontent.com",
      clientSecret: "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",
      isEnabled: true,
    },
  });

  // === SEED CUSTOM PLAN ===
  // Buat user untuk custom plan
  const customPlanUser = await prisma.user.create({
    data: {
      name: "Custom Plan User",
      email: "custom@example.com",
      password: hashedPassword,
      role: "BRAND_MANAGER",
      companyName: "Custom Beauty Brand",
      phone: "+628777777777",
      industry: "Beauty",
      country: "Indonesia",
      consultation: false,
      emailVerified: new Date(),
    },
  });

  // Buat custom plan untuk user tersebut
  const customPlan = await prisma.servicePlan.create({
    data: {
      name: "Custom Plan for Custom Beauty Brand",
      description: "Custom plan with selected features",
      price: 450000, // Total dari fitur yang dipilih
      custom: true,
      ownerId: customPlanUser.id,
      requestLimit: 5000,
    },
  });

  // Ambil beberapa feature group untuk custom plan
  const selectedFeatureGroups = await prisma.featureGroup.findMany({
    where: {
      key: {
        in: ["makeup_tryon", "skin_analysis", "find_the_look_makeup"],
      },
    },
  });

  // Buat PlanFeatureGroup untuk custom plan
  for (const group of selectedFeatureGroups) {
    await prisma.planFeatureGroup.create({
      data: {
        planId: customPlan.id,
        groupId: group.id,
        isEnabled: true,
        requestLimit: 1000,
        isUnlimited: false,
      },
    });
  }

  // Buat brand untuk custom plan user
  await prisma.brand.create({
    data: {
      name: "Custom Beauty Brand",
      slug: "custom-beauty-brand",
      description: "Brand with custom plan",
      website: "https://custombeautybrand.com",
      userId: customPlanUser.id,
      isActive: true,
    },
  });

  // Create subscription for custom plan user
  const customSubscription = await prisma.subscription.create({
    data: {
      userId: customPlanUser.id,
      planId: customPlan.id,
      status: "ACTIVE",
      startDate: new Date(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      currentUsage: 0,
      requestLimit: customPlan.requestLimit || 5000,
    },
  });

  // Create feature usage for custom plan user
  for (const group of selectedFeatureGroups) {
    await prisma.featureUsage.create({
      data: {
        subscriptionId: customSubscription.id,
        featureGroupKey: group.key,
        usageCount: 0,
        limit: 1000,
        isEnabled: true,
      },
    });
  }

  console.log(`Created subscription for Custom Beauty Brand with custom plan`);

  console.log("all tables successfully created! 🎉");
  console.log("Custom plan created for user: custom@example.com");
}

// ===== MASTER PERMISSION CRUD =====
// Role constants
const ALL_ROLES = ["OWNER", "ADMIN", "MEMBER", "VIEWER"];
const ADMIN_ROLES = ["OWNER", "ADMIN"];
const MEMBER_ROLES = ["OWNER", "ADMIN", "MEMBER"];
const VIEWER_ROLES = ["OWNER", "ADMIN", "MEMBER", "VIEWER"];

// Helper mapping for roles per permission
const PERMISSION_ROLE_MAP = {
  // Product
  CREATE_PRODUCT: MEMBER_ROLES,
  READ_PRODUCT: VIEWER_ROLES,
  UPDATE_PRODUCT: MEMBER_ROLES,
  DELETE_PRODUCT: ADMIN_ROLES,
  // Team
  CREATE_TEAM: ADMIN_ROLES,
  READ_TEAM: VIEWER_ROLES,
  UPDATE_TEAM: ADMIN_ROLES,
  DELETE_TEAM: ADMIN_ROLES,
  // Member
  MANAGE_MEMBER: ADMIN_ROLES,
  VIEW_MEMBER: VIEWER_ROLES,
  // Technology/AI
  USE_TECHNOLOGY_VIRTUAL_TRYON: MEMBER_ROLES,
  USE_TECHNOLOGY_SKIN_ANALYSIS: MEMBER_ROLES,
  CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON: ADMIN_ROLES,
  CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS: ADMIN_ROLES,
  VIEW_TECHNOLOGY_ANALYTICS: VIEWER_ROLES,
  // API/SDK
  MANAGE_API_KEY: ADMIN_ROLES,
  VIEW_API_USAGE: VIEWER_ROLES,
  // Billing
  VIEW_BILLING: ADMIN_ROLES,
  MANAGE_BILLING: ADMIN_ROLES,
  // Support
  CREATE_SUPPORT_TICKET: VIEWER_ROLES,
  VIEW_SUPPORT_TICKET: VIEWER_ROLES,
  // Audit
  VIEW_AUDIT_LOG: ADMIN_ROLES,
  // Export
  EXPORT_DATA: ADMIN_ROLES,
  // Brand
  MANAGE_BRAND_SETTINGS: ADMIN_ROLES,
};

const MASTER_PERMISSIONS = [
  // Dashboard
  {
    key: "VIEW_DASHBOARD",
    label: "View Dashboard",
    group: "Dashboard",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "VIEW_ANALYTICS",
    label: "View Analytics",
    group: "Dashboard",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "VIEW_CUSTOMER_INSIGHTS",
    label: "View Customer Insights",
    group: "Dashboard",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "VIEW_PRODUCT_PERFORMANCE",
    label: "View Product Performance",
    group: "Dashboard",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "VIEW_REPORTS",
    label: "View Reports",
    group: "Dashboard",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "EXPORT_REPORTS",
    label: "Export Reports",
    group: "Dashboard",
    action: "EXPORT",
    roles: MEMBER_ROLES,
  },
  // Technology Subscriptions
  {
    key: "VIEW_TECHNOLOGY_SUBSCRIPTIONS",
    label: "View Technology Subscriptions",
    group: "Technology",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "MANAGE_TECHNOLOGY_SUBSCRIPTIONS",
    label: "Manage Technology Subscriptions",
    group: "Technology",
    action: "MANAGE",
    roles: ADMIN_ROLES,
  },
  // SDK Download
  {
    key: "VIEW_SDK_DOWNLOAD",
    label: "View SDK Download Center",
    group: "SDK",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "DOWNLOAD_SDK",
    label: "Download SDK",
    group: "SDK",
    action: "DOWNLOAD",
    roles: MEMBER_ROLES,
  },
  // Preview Demo
  {
    key: "VIEW_PREVIEW_DEMO",
    label: "View Preview Demo",
    group: "Demo",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  // Integration Wizard
  {
    key: "VIEW_INTEGRATION_WIZARD",
    label: "View Integration Wizard",
    group: "Integration",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "CONFIGURE_INTEGRATION",
    label: "Configure Integration",
    group: "Integration",
    action: "CONFIGURE",
    roles: MEMBER_ROLES,
  },
  // Billing
  {
    key: "VIEW_BILLING",
    label: "View Billing",
    group: "Billing",
    action: "READ",
    roles: ADMIN_ROLES,
  },
  {
    key: "MANAGE_BILLING",
    label: "Manage Billing",
    group: "Billing",
    action: "MANAGE",
    roles: ADMIN_ROLES,
  },
  // Notifications
  {
    key: "VIEW_NOTIFICATIONS",
    label: "View Notifications",
    group: "Notifications",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "MANAGE_NOTIFICATIONS",
    label: "Manage Notifications",
    group: "Notifications",
    action: "MANAGE",
    roles: MEMBER_ROLES,
  },
  // Support
  {
    key: "VIEW_SUPPORT",
    label: "View Support",
    group: "Support",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "CREATE_SUPPORT_TICKET",
    label: "Create Support Ticket",
    group: "Support",
    action: "CREATE",
    roles: VIEWER_ROLES,
  },
  // Teams
  {
    key: "VIEW_TEAMS",
    label: "View Teams",
    group: "Teams",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "MANAGE_TEAMS",
    label: "Manage Teams",
    group: "Teams",
    action: "MANAGE",
    roles: ADMIN_ROLES,
  },
  // Activity Log
  {
    key: "VIEW_ACTIVITY_LOG",
    label: "View Activity Log",
    group: "Activity",
    action: "READ",
    roles: ADMIN_ROLES,
  },
  // Settings
  {
    key: "VIEW_SETTINGS",
    label: "View Settings",
    group: "Settings",
    action: "READ",
    roles: VIEWER_ROLES,
  },
  {
    key: "MANAGE_SETTINGS",
    label: "Manage Settings",
    group: "Settings",
    action: "MANAGE",
    roles: ADMIN_ROLES,
  },
  // Product
  {
    key: "CREATE_PRODUCT",
    label: "Create Product",
    group: "Product",
    action: "CREATE",
    roles: PERMISSION_ROLE_MAP.CREATE_PRODUCT,
  },
  {
    key: "READ_PRODUCT",
    label: "View Product",
    group: "Product",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.READ_PRODUCT,
  },
  {
    key: "UPDATE_PRODUCT",
    label: "Edit Product",
    group: "Product",
    action: "UPDATE",
    roles: PERMISSION_ROLE_MAP.UPDATE_PRODUCT,
  },
  {
    key: "DELETE_PRODUCT",
    label: "Delete Product",
    group: "Product",
    action: "DELETE",
    roles: PERMISSION_ROLE_MAP.DELETE_PRODUCT,
  },
  // Team
  {
    key: "CREATE_TEAM",
    label: "Create Team",
    group: "Team",
    action: "CREATE",
    roles: PERMISSION_ROLE_MAP.CREATE_TEAM,
  },
  {
    key: "READ_TEAM",
    label: "View Team",
    group: "Team",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.READ_TEAM,
  },
  {
    key: "UPDATE_TEAM",
    label: "Edit Team",
    group: "Team",
    action: "UPDATE",
    roles: PERMISSION_ROLE_MAP.UPDATE_TEAM,
  },
  {
    key: "DELETE_TEAM",
    label: "Delete Team",
    group: "Team",
    action: "DELETE",
    roles: PERMISSION_ROLE_MAP.DELETE_TEAM,
  },
  // Member
  {
    key: "MANAGE_MEMBER",
    label: "Manage Member",
    group: "Member",
    action: "MANAGE",
    roles: PERMISSION_ROLE_MAP.MANAGE_MEMBER,
  },
  {
    key: "VIEW_MEMBER",
    label: "View Member",
    group: "Member",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_MEMBER,
  },
  // Technology/AI
  {
    key: "USE_TECHNOLOGY_VIRTUAL_TRYON",
    label: "Use Virtual Try-On",
    group: "Technology",
    action: "USE",
    roles: PERMISSION_ROLE_MAP.USE_TECHNOLOGY_VIRTUAL_TRYON,
  },
  {
    key: "USE_TECHNOLOGY_SKIN_ANALYSIS",
    label: "Use Skin Analysis",
    group: "Technology",
    action: "USE",
    roles: PERMISSION_ROLE_MAP.USE_TECHNOLOGY_SKIN_ANALYSIS,
  },
  {
    key: "CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON",
    label: "Configure Virtual Try-On",
    group: "Technology",
    action: "CONFIGURE",
    roles: PERMISSION_ROLE_MAP.CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON,
  },
  {
    key: "CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS",
    label: "Configure Skin Analysis",
    group: "Technology",
    action: "CONFIGURE",
    roles: PERMISSION_ROLE_MAP.CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS,
  },
  {
    key: "VIEW_TECHNOLOGY_ANALYTICS",
    label: "View Technology Analytics",
    group: "Technology",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_TECHNOLOGY_ANALYTICS,
  },
  // API/SDK
  {
    key: "MANAGE_API_KEY",
    label: "Manage API Key",
    group: "API",
    action: "MANAGE",
    roles: PERMISSION_ROLE_MAP.MANAGE_API_KEY,
  },
  {
    key: "VIEW_API_USAGE",
    label: "View API Usage",
    group: "API",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_API_USAGE,
  },
  // Billing
  {
    key: "VIEW_BILLING",
    label: "View Billing",
    group: "Billing",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_BILLING,
  },
  {
    key: "MANAGE_BILLING",
    label: "Manage Billing",
    group: "Billing",
    action: "MANAGE",
    roles: PERMISSION_ROLE_MAP.MANAGE_BILLING,
  },
  // Support
  {
    key: "CREATE_SUPPORT_TICKET",
    label: "Create Support Ticket",
    group: "Support",
    action: "CREATE",
    roles: PERMISSION_ROLE_MAP.CREATE_SUPPORT_TICKET,
  },
  {
    key: "VIEW_SUPPORT_TICKET",
    label: "View Support Ticket",
    group: "Support",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_SUPPORT_TICKET,
  },
  // Audit
  {
    key: "VIEW_AUDIT_LOG",
    label: "View Audit Log",
    group: "Audit",
    action: "READ",
    roles: PERMISSION_ROLE_MAP.VIEW_AUDIT_LOG,
  },
  // Export
  {
    key: "EXPORT_DATA",
    label: "Export Data",
    group: "Export",
    action: "EXPORT",
    roles: PERMISSION_ROLE_MAP.EXPORT_DATA,
  },
  // Brand
  {
    key: "MANAGE_BRAND_SETTINGS",
    label: "Manage Brand Settings",
    group: "Brand",
    action: "MANAGE",
    roles: PERMISSION_ROLE_MAP.MANAGE_BRAND_SETTINGS,
  },
];

async function seedMasterPermissions() {
  for (const perm of MASTER_PERMISSIONS) {
    await prisma.permissionKey.upsert({
      where: { key: perm.key },
      update: perm,
      create: perm,
    });
  }
}

// ===== DEFAULT PERMISSION KEYS =====
const PERMISSIONS = MASTER_PERMISSIONS.map((p) => p.key);

const DEFAULT_ROLE_PERMISSIONS = {
  OWNER: {
    // Dashboard
    VIEW_DASHBOARD: true,
    VIEW_ANALYTICS: true,
    VIEW_CUSTOMER_INSIGHTS: true,
    VIEW_PRODUCT_PERFORMANCE: true,
    VIEW_REPORTS: true,
    EXPORT_REPORTS: true,
    // Technology
    VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
    MANAGE_TECHNOLOGY_SUBSCRIPTIONS: true,
    USE_TECHNOLOGY_VIRTUAL_TRYON: true,
    USE_TECHNOLOGY_SKIN_ANALYSIS: true,
    CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON: true,
    CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS: true,
    VIEW_TECHNOLOGY_ANALYTICS: true,
    // SDK
    VIEW_SDK_DOWNLOAD: true,
    DOWNLOAD_SDK: true,
    // Demo
    VIEW_PREVIEW_DEMO: true,
    // Integration
    VIEW_INTEGRATION_WIZARD: true,
    CONFIGURE_INTEGRATION: true,
    // Billing
    VIEW_BILLING: true,
    MANAGE_BILLING: true,
    // Notifications
    VIEW_NOTIFICATIONS: true,
    MANAGE_NOTIFICATIONS: true,
    // Support
    VIEW_SUPPORT: true,
    CREATE_SUPPORT_TICKET: true,
    VIEW_SUPPORT_TICKET: true,
    // Teams
    VIEW_TEAMS: true,
    MANAGE_TEAMS: true,
    MANAGE_TEAM: true,
    MANAGE_MEMBER: true,
    VIEW_MEMBER: true,
    // Activity
    VIEW_ACTIVITY_LOG: true,
    VIEW_AUDIT_LOG: true,
    // Settings
    VIEW_SETTINGS: true,
    MANAGE_SETTINGS: true,
    MANAGE_BRAND_SETTINGS: true,
    // Product
    CREATE_PRODUCT: true,
    READ_PRODUCT: true,
    UPDATE_PRODUCT: true,
    DELETE_PRODUCT: true,
    // API
    MANAGE_API_KEY: true,
    VIEW_API_USAGE: true,
    // Export
    EXPORT_DATA: true,
  },
  ADMIN: {
    // Dashboard
    VIEW_DASHBOARD: true,
    VIEW_ANALYTICS: true,
    VIEW_CUSTOMER_INSIGHTS: true,
    VIEW_PRODUCT_PERFORMANCE: true,
    VIEW_REPORTS: true,
    EXPORT_REPORTS: true,
    // Technology
    VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
    MANAGE_TECHNOLOGY_SUBSCRIPTIONS: true,
    USE_TECHNOLOGY_VIRTUAL_TRYON: true,
    USE_TECHNOLOGY_SKIN_ANALYSIS: true,
    CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON: true,
    CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS: true,
    VIEW_TECHNOLOGY_ANALYTICS: true,
    // SDK
    VIEW_SDK_DOWNLOAD: true,
    DOWNLOAD_SDK: true,
    // Demo
    VIEW_PREVIEW_DEMO: true,
    // Integration
    VIEW_INTEGRATION_WIZARD: true,
    CONFIGURE_INTEGRATION: true,
    // Billing
    VIEW_BILLING: true,
    MANAGE_BILLING: true,
    // Notifications
    VIEW_NOTIFICATIONS: true,
    MANAGE_NOTIFICATIONS: true,
    // Support
    VIEW_SUPPORT: true,
    CREATE_SUPPORT_TICKET: true,
    VIEW_SUPPORT_TICKET: true,
    // Teams
    VIEW_TEAMS: true,
    MANAGE_TEAMS: true,
    MANAGE_TEAM: true,
    MANAGE_MEMBER: true,
    VIEW_MEMBER: true,
    // Activity
    VIEW_ACTIVITY_LOG: true,
    VIEW_AUDIT_LOG: true,
    // Settings
    VIEW_SETTINGS: true,
    MANAGE_SETTINGS: true,
    MANAGE_BRAND_SETTINGS: true,
    // Product
    CREATE_PRODUCT: true,
    READ_PRODUCT: true,
    UPDATE_PRODUCT: true,
    DELETE_PRODUCT: true,
    // API
    MANAGE_API_KEY: true,
    VIEW_API_USAGE: true,
    // Export
    EXPORT_DATA: true,
  },
  MEMBER: {
    // Dashboard
    VIEW_DASHBOARD: true,
    VIEW_ANALYTICS: true,
    VIEW_CUSTOMER_INSIGHTS: true,
    VIEW_PRODUCT_PERFORMANCE: true,
    VIEW_REPORTS: true,
    EXPORT_REPORTS: true,
    // Technology
    VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
    MANAGE_TECHNOLOGY_SUBSCRIPTIONS: false,
    USE_TECHNOLOGY_VIRTUAL_TRYON: true,
    USE_TECHNOLOGY_SKIN_ANALYSIS: true,
    CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON: false,
    CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS: false,
    VIEW_TECHNOLOGY_ANALYTICS: true,
    // SDK
    VIEW_SDK_DOWNLOAD: true,
    DOWNLOAD_SDK: true,
    // Demo
    VIEW_PREVIEW_DEMO: true,
    // Integration
    VIEW_INTEGRATION_WIZARD: true,
    CONFIGURE_INTEGRATION: true,
    // Billing
    VIEW_BILLING: false,
    MANAGE_BILLING: false,
    // Notifications
    VIEW_NOTIFICATIONS: true,
    MANAGE_NOTIFICATIONS: true,
    // Support
    VIEW_SUPPORT: true,
    CREATE_SUPPORT_TICKET: true,
    VIEW_SUPPORT_TICKET: true,
    // Teams
    VIEW_TEAMS: true,
    MANAGE_TEAMS: false,
    MANAGE_TEAM: false,
    MANAGE_MEMBER: false,
    VIEW_MEMBER: true,
    // Activity
    VIEW_ACTIVITY_LOG: false,
    VIEW_AUDIT_LOG: false,
    // Settings
    VIEW_SETTINGS: true,
    MANAGE_SETTINGS: false,
    MANAGE_BRAND_SETTINGS: false,
    // Product
    CREATE_PRODUCT: true,
    READ_PRODUCT: true,
    UPDATE_PRODUCT: true,
    DELETE_PRODUCT: false,
    // API
    MANAGE_API_KEY: false,
    VIEW_API_USAGE: true,
    // Export
    EXPORT_DATA: false,
  },
  VIEWER: {
    // Dashboard
    VIEW_DASHBOARD: true,
    VIEW_ANALYTICS: true,
    VIEW_CUSTOMER_INSIGHTS: true,
    VIEW_PRODUCT_PERFORMANCE: true,
    VIEW_REPORTS: true,
    EXPORT_REPORTS: false,
    // Technology
    VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
    MANAGE_TECHNOLOGY_SUBSCRIPTIONS: false,
    USE_TECHNOLOGY_VIRTUAL_TRYON: false,
    USE_TECHNOLOGY_SKIN_ANALYSIS: false,
    CONFIGURE_TECHNOLOGY_VIRTUAL_TRYON: false,
    CONFIGURE_TECHNOLOGY_SKIN_ANALYSIS: false,
    VIEW_TECHNOLOGY_ANALYTICS: true,
    // SDK
    VIEW_SDK_DOWNLOAD: true,
    DOWNLOAD_SDK: false,
    // Demo
    VIEW_PREVIEW_DEMO: true,
    // Integration
    VIEW_INTEGRATION_WIZARD: true,
    CONFIGURE_INTEGRATION: false,
    // Billing
    VIEW_BILLING: false,
    MANAGE_BILLING: false,
    // Notifications
    VIEW_NOTIFICATIONS: true,
    MANAGE_NOTIFICATIONS: false,
    // Support
    VIEW_SUPPORT: true,
    CREATE_SUPPORT_TICKET: true,
    VIEW_SUPPORT_TICKET: true,
    // Teams
    VIEW_TEAMS: true,
    MANAGE_TEAMS: false,
    MANAGE_TEAM: false,
    MANAGE_MEMBER: false,
    VIEW_MEMBER: true,
    // Activity
    VIEW_ACTIVITY_LOG: false,
    VIEW_AUDIT_LOG: false,
    // Settings
    VIEW_SETTINGS: true,
    MANAGE_SETTINGS: false,
    MANAGE_BRAND_SETTINGS: false,
    // Product
    CREATE_PRODUCT: false,
    READ_PRODUCT: true,
    UPDATE_PRODUCT: false,
    DELETE_PRODUCT: false,
    // API
    MANAGE_API_KEY: false,
    VIEW_API_USAGE: true,
    // Export
    EXPORT_DATA: false,
  },
};

async function seedDefaultPermissions() {
  const teams = await prisma.team.findMany({ include: { members: true } });
  for (const team of teams) {
    for (const member of team.members) {
      const role = member.role;
      const perms = DEFAULT_ROLE_PERMISSIONS[role];
      for (const key of PERMISSIONS) {
        await prisma.permission.upsert({
          where: {
            teamId_userId_key: {
              teamId: team.id,
              userId: member.userId,
              key,
            },
          },
          update: { granted: perms[key] ?? false },
          create: {
            teamId: team.id,
            userId: member.userId,
            key,
            granted: perms[key] ?? false,
          },
        });
      }
    }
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

  await seedMasterPermissions();
}

// Seed conversion rate data
async function seedConversionRateData() {
  console.log("💰 Seeding Conversion Rate Data...");

  // Get all subscriptions with products
  const subscriptions = await prisma.subscription.findMany({
    include: {
      user: true,
      products: true,
    },
  });

  for (const subscription of subscriptions) {
    if (subscription.products.length === 0) continue;

    // Calculate total revenue from products
    const totalRevenue = subscription.products.reduce((sum, product) => {
      return sum + product.sales * product.price;
    }, 0);

    // Calculate total users and buyers from product sales data
    let totalUsers = 0;
    let totalBuyers = 0;

    for (const product of subscription.products) {
      // Use product.sales as total buyers (since each sale = 1 buyer)
      totalBuyers += product.sales;
      // Estimate total users based on conversion rate
      // If conversion rate is 20%, then users = buyers / 0.2
      const estimatedConversionRate = product.conversionRate / 100;
      const estimatedUsers =
        estimatedConversionRate > 0
          ? Math.floor(product.sales / estimatedConversionRate)
          : product.sales * 5;
      totalUsers += estimatedUsers;
    }

    // Create conversion rate records for each feature group
    const featureGroups = await prisma.featureGroup.findMany({
      where: {
        plans: {
          some: { planId: subscription.planId },
        },
      },
    });

    // Prepare all conversion rate data first
    const conversionRateData = [];

    for (const group of featureGroups) {
      // Distribute users and buyers proportionally across feature groups
      const groupUsers = Math.floor(totalUsers / featureGroups.length);
      const groupBuyers = Math.floor(totalBuyers / featureGroups.length);
      const groupRevenue = Math.floor(totalRevenue / featureGroups.length);

      // Create conversion rate record for last 30 days
      for (let day = 29; day >= 0; day--) {
        const conversionDate = new Date();
        conversionDate.setDate(conversionDate.getDate() - day);

        // Add some variation to daily data
        const dailyVariation = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
        const dailyUsers = Math.floor((groupUsers * dailyVariation) / 30);
        const dailyBuyers = Math.floor((groupBuyers * dailyVariation) / 30);
        const dailyRevenue = Math.floor((groupRevenue * dailyVariation) / 30);

        // Calculate totalUsage based on users (sinkron dengan DailyUsage)
        const dailyTotalUsage = Math.floor(dailyUsers * 2.5); // 2.5 usage per user
        const dailyUniqueUsers = Math.floor(dailyUsers * 0.7); // 70% unique users

        // Add to batch data instead of individual upsert
        conversionRateData.push({
          subscriptionId: subscription.id,
          featureGroupKey: group.key,
          conversionDate: conversionDate,
          totalUsers: dailyUsers,
          totalBuyers: dailyBuyers,
          conversionRate: dailyUsers > 0 ? (dailyBuyers / dailyUsers) * 100 : 0,
          totalUsage: dailyTotalUsage,
          uniqueUsers: dailyUniqueUsers,
        });
      }
    }

    // Batch upsert all conversion rate data
    if (conversionRateData.length > 0) {
      await prisma.conversionRate.createMany({
        data: conversionRateData,
        skipDuplicates: true, // Skip duplicates instead of upsert
      });
    }

    console.log(
      `✅ Created conversion rate data for ${subscription.user.name} (${subscription.products.length} products, $${totalRevenue} revenue)`,
    );
  }
}

// New function to ensure DailyUsage and ConversionRate are synchronized (OPTIMIZED)
async function seedSynchronizedUsageData() {
  console.log("🔄 Seeding Synchronized Usage Data...");

  // Get all subscriptions
  const subscriptions = await prisma.subscription.findMany({
    include: {
      user: true,
    },
  });

  // Prepare all data first, then batch insert
  const dailyUsageData = [];
  const conversionRateData = [];

  for (const subscription of subscriptions) {
    // Get feature groups for this subscription
    const featureGroups = await prisma.featureGroup.findMany({
      where: {
        plans: {
          some: { planId: subscription.planId },
        },
      },
    });

    for (const group of featureGroups) {
      // Create synchronized data for last 30 days
      for (let day = 29; day >= 0; day--) {
        const usageDate = new Date();
        usageDate.setDate(usageDate.getDate() - day);

        // Generate realistic daily data
        const totalUsers = Math.floor(Math.random() * 200) + 50; // 50-250 users per day
        const totalBuyers = Math.floor(Math.random() * 50) + 10; // 10-60 buyers per day
        const totalUsage = Math.floor(totalUsers * 2.5); // 2.5 usage per user (sinkron)
        const uniqueUsers = Math.floor(totalUsers * 0.7); // 70% unique users (sinkron)
        const avgResponseTime = Math.floor(Math.random() * 300) + 100; // 100-400ms
        const errorCount = Math.floor(Math.random() * 10) + 1; // 1-11 errors

        // Add to batch data for DailyUsage
        dailyUsageData.push({
          subscriptionId: subscription.id,
          featureGroupKey: group.key,
          usageDate: usageDate,
          totalUsage: totalUsage,
          uniqueUsers: uniqueUsers,
          avgResponseTime: avgResponseTime,
          errorCount: errorCount,
        });

        // Add to batch data for ConversionRate
        const conversionRate =
          totalUsers > 0 ? (totalBuyers / totalUsers) * 100 : 0;

        conversionRateData.push({
          subscriptionId: subscription.id,
          featureGroupKey: group.key,
          conversionDate: usageDate,
          totalUsers: totalUsers,
          totalBuyers: totalBuyers,
          conversionRate: conversionRate,
          totalUsage: totalUsage, // Sinkron dengan DailyUsage
          uniqueUsers: uniqueUsers, // Sinkron dengan DailyUsage
        });
      }
    }

    console.log(
      `✅ Prepared synchronized usage data for ${subscription.user.name}`,
    );
  }

  // Batch insert all DailyUsage data
  if (dailyUsageData.length > 0) {
    console.log(
      `📦 Batch inserting ${dailyUsageData.length} daily usage entries...`,
    );
    await prisma.dailyUsage.createMany({
      data: dailyUsageData,
      skipDuplicates: true,
    });
  }

  // Batch insert all ConversionRate data
  if (conversionRateData.length > 0) {
    console.log(
      `📦 Batch inserting ${conversionRateData.length} conversion rate entries...`,
    );
    await prisma.conversionRate.createMany({
      data: conversionRateData,
      skipDuplicates: true,
    });
  }

  console.log(`✅ Completed synchronized usage data seeding`);
}

// Seed billing data
async function seedBillingData() {
  // Get all subscriptions with their users and plans
  const subscriptions = await prisma.subscription.findMany({
    include: {
      user: true,
      plan: true,
    },
  });

  console.log(
    `Found ${subscriptions.length} subscriptions to create billing for`,
  );

  if (subscriptions.length > 0) {
    // Create billing records for each subscription
    const billingData = [
      // Luna Skincare - Freemium (Free)
      {
        userId: subscriptions.find((s) => s.plan.name === "Freemium")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Freemium")
          ?.id,
        status: "PAID",
        amountPaid: 0, // Free plan
        method: "Free Trial",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/freemium-1",
      },
      // Bloom Cosmetics - Mix'nMatch
      {
        userId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")
          ?.id,
        status: "PAID",
        amountPaid: 1000,
        method: "Visa ****4242",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/mixnmatch-1",
      },
      // Glow Essentials - Basic Paid
      {
        userId: subscriptions.find((s) => s.plan.name === "Basic Paid")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Basic Paid")
          ?.id,
        status: "PAID",
        amountPaid: 5000,
        method: "Mastercard ****5555",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/basic-1",
      },
      // Radiant Beauty - Skin Analysis & Simulation
      {
        userId: subscriptions.find(
          (s) => s.plan.name === "Skin Analysis & Simulation",
        )?.userId,
        subscriptionId: subscriptions.find(
          (s) => s.plan.name === "Skin Analysis & Simulation",
        )?.id,
        status: "PAID",
        amountPaid: 3000,
        method: "Visa ****1234",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/skin-1",
      },
      // Pure Harmony - Annual Premium
      {
        userId: subscriptions.find((s) => s.plan.name === "Annual Premium")
          ?.userId,
        subscriptionId: subscriptions.find(
          (s) => s.plan.name === "Annual Premium",
        )?.id,
        status: "PAID",
        amountPaid: 25000,
        method: "Visa ****9876",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/annual-1",
      },
      // Custom Beauty Brand - Custom Plan
      {
        userId: subscriptions.find((s) => s.plan.custom === true)?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.custom === true)?.id,
        status: "PAID",
        amountPaid: 450000,
        method: "Bank Transfer",
        statusBilling: "completed",
        paidAt: new Date("2024-12-01"),
        invoiceUrl: "https://example.com/invoice/custom-1",
      },
    ];

    // Create billing records
    for (const billing of billingData) {
      if (billing.userId && billing.subscriptionId) {
        await prisma.billing.upsert({
          where: {
            id: `billing-${billing.userId}-${billing.subscriptionId}`,
          },
          update: billing,
          create: {
            id: `billing-${billing.userId}-${billing.subscriptionId}`,
            ...billing,
          },
        });

        console.log(
          `Created billing for user ${billing.userId} with amount $${billing.amountPaid}`,
        );
      }
    }

    // Create additional billing records for monthly renewals
    const additionalBillingData = [
      // Monthly renewals for paid plans
      {
        userId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")
          ?.id,
        status: "paid",
        amountPaid: 1000,
        method: "Visa ****4242",
        statusBilling: "completed",
        paidAt: new Date("2024-11-01"),
        invoiceUrl: "https://example.com/invoice/mixnmatch-2",
      },
      {
        userId: subscriptions.find((s) => s.plan.name === "Basic Paid")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Basic Paid")
          ?.id,
        status: "paid",
        amountPaid: 5000,
        method: "Mastercard ****5555",
        statusBilling: "completed",
        paidAt: new Date("2024-11-01"),
        invoiceUrl: "https://example.com/invoice/basic-2",
      },
      {
        userId: subscriptions.find(
          (s) => s.plan.name === "Skin Analysis & Simulation",
        )?.userId,
        subscriptionId: subscriptions.find(
          (s) => s.plan.name === "Skin Analysis & Simulation",
        )?.id,
        status: "paid",
        amountPaid: 3000,
        method: "Visa ****1234",
        statusBilling: "completed",
        paidAt: new Date("2024-11-01"),
        invoiceUrl: "https://example.com/invoice/skin-2",
      },
      // Some pending and failed payments
      {
        userId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Mix'nMatch")
          ?.id,
        status: "pending",
        amountPaid: 1000,
        method: "Visa ****4242",
        statusBilling: "pending",
        paidAt: new Date("2024-12-15"),
        invoiceUrl: "https://example.com/invoice/mixnmatch-3",
      },
      {
        userId: subscriptions.find((s) => s.plan.name === "Basic Paid")?.userId,
        subscriptionId: subscriptions.find((s) => s.plan.name === "Basic Paid")
          ?.id,
        status: "failed",
        amountPaid: 5000,
        method: "Mastercard ****5555",
        statusBilling: "failed",
        paidAt: new Date("2024-12-10"),
        invoiceUrl: "https://example.com/invoice/basic-3",
      },
    ];

    for (const billing of additionalBillingData) {
      if (billing.userId && billing.subscriptionId) {
        await prisma.billing.upsert({
          where: {
            id: `billing-${billing.userId}-${billing.subscriptionId}-${billing.paidAt.getTime()}`,
          },
          update: billing,
          create: {
            id: `billing-${billing.userId}-${billing.subscriptionId}-${billing.paidAt.getTime()}`,
            ...billing,
          },
        });
      }
    }

    console.log("Billing data seeded successfully!");
  } else {
    console.log("No subscriptions found to create billing for");
  }
}

await seedDefaultPermissions();

await main();

// Seed billing data after main() has created subscriptions
await seedBillingData();

// Seed conversion rate data after products are created
await seedConversionRateData();
await seedSynchronizedUsageData();

// Seed API endpoints
console.log("🌱 Seeding API Endpoints...");

const apiEndpoints = [
  // Brand Details & Feature APIs
  {
    name: "Get Brand Details by API Key",
    endpoint: "/api/brand-detail",
    method: "GET",
    category: "Brand Details & Feature",
    description: "Get comprehensive brand details using API key authentication",
    isActive: true,
    requiresAuth: true,
    rateLimit: 1000,
  },
  {
    name: "Get Brand Features by API Key",
    endpoint: "/api/brand-features",
    method: "GET",
    category: "Brand Details & Feature",
    description: "Get comprehensive brand features and capabilities",
    isActive: true,
    requiresAuth: true,
    rateLimit: 1000,
  },

  // Usage Management APIs
  {
    name: "Get Current Usage",
    endpoint: "/api/usage-management",
    method: "GET",
    category: "Usage Management",
    description: "Get current usage for all feature groups",
    isActive: true,
    requiresAuth: true,
    rateLimit: 500,
  },
  {
    name: "Get Usage for Specific Feature Group",
    endpoint: "/api/usage-management",
    method: "GET",
    category: "Usage Management",
    description: "Get usage data for a specific feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 500,
  },
  {
    name: "Get Usage for Specific Feature",
    endpoint: "/api/usage-management",
    method: "GET",
    category: "Usage Management",
    description: "Get granular usage for a specific feature",
    isActive: true,
    requiresAuth: true,
    rateLimit: 500,
  },

  // Usage Increment APIs
  {
    name: "Increment Token Usage (Group)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment token usage for a feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment Tryon Usage (Group)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment tryon usage for a feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment Simulation Usage (Group)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment simulation usage for a feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment SKU Usage (Group)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment SKU usage for a feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment Tryon Usage (Feature)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment tryon usage for a specific feature",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment SKU Usage (Feature)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment SKU usage for a specific feature",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },
  {
    name: "Increment Unique User Usage (Feature)",
    endpoint: "/api/usage-management",
    method: "POST",
    category: "Usage Increment",
    description: "Increment unique user count for a specific feature",
    isActive: true,
    requiresAuth: true,
    rateLimit: 200,
  },

  // Usage Decrease APIs
  {
    name: "Decrease Token Usage (Group)",
    endpoint: "/api/usage-management",
    method: "PUT",
    category: "Usage Decrease",
    description: "Decrease token usage for a feature group",
    isActive: true,
    requiresAuth: true,
    rateLimit: 100,
  },
  {
    name: "Decrease Tryon Usage (Feature)",
    endpoint: "/api/usage-management",
    method: "PUT",
    category: "Usage Decrease",
    description: "Decrease tryon usage for a specific feature",
    isActive: true,
    requiresAuth: true,
    rateLimit: 100,
  },
];

for (const endpoint of apiEndpoints) {
  await prisma.apiEndpoint.upsert({
    where: {
      endpoint_method: {
        endpoint: endpoint.endpoint,
        method: endpoint.method,
      },
    },
    update: endpoint,
    create: endpoint,
  });
}

console.log(
  `✅ API Endpoints seeded successfully! Created ${apiEndpoints.length} endpoints`,
);

// ===== COMMON TECHNOLOGY SETTINGS =====
console.log("🌐 Seeding Common Technology Settings...");

// Get admin user for updatedByUserId
const adminUser = await prisma.user.findFirst({
  where: { role: "ADMIN" },
});

const commonTechnologySettings = {
  numberOfAdminAccounts: "unlimited",
  documentCenter: "https://docs.technogate.com",
  webBrowserSupport: "Chrome, Firefox, Safari, Edge",
  emailSupport: "support@technogate.com",
  supportedLanguages: "english_arabic",

  // Feature toggles - all enabled by default
  businessInsights: true,
  beforeAndAfter: true,
  uploadImage: true,
  uploadVideo: true,
  uploadModel: true,
  shareImage: true,
  resetOption: true,
  shareVideo: true,
  videoRecording: true,
  rotateCamera: true,

  // Metadata
  updatedByUserId: adminUser?.id || null,
};

// Check if common technology settings already exist
const existingSettings = await prisma.commonTechnologySettings.findFirst();

if (existingSettings) {
  // Update existing settings
  await prisma.commonTechnologySettings.update({
    where: { id: existingSettings.id },
    data: commonTechnologySettings,
  });
} else {
  // Create new settings
  await prisma.commonTechnologySettings.create({
    data: commonTechnologySettings,
  });
}

console.log("✅ Common Technology Settings seeded successfully!");

// ===== PLATFORM SETTINGS =====
console.log("🌍 Seeding Platform Settings...");

// Platform Localization
const existingLocalization = await prisma.platformLocalization.findFirst();
if (existingLocalization) {
  await prisma.platformLocalization.update({
    where: { id: existingLocalization.id },
    data: {
      defaultLanguage: "en",
      timezone: "utc",
      enableRTL: false,
      updatedByUserId: adminUser?.id || null,
    },
  });
} else {
  await prisma.platformLocalization.create({
    data: {
      defaultLanguage: "en",
      timezone: "utc",
      enableRTL: false,
      updatedByUserId: adminUser?.id || null,
    },
  });
}

// Platform Branding
const existingBranding = await prisma.platformBranding.findFirst();
if (existingBranding) {
  await prisma.platformBranding.update({
    where: { id: existingBranding.id },
    data: {
      platformName: "Novagates",
      supportEmail: "support@novagates.com",
      logoUrl: null,
      enableWhiteLabel: false,
      updatedByUserId: adminUser?.id || null,
    },
  });
} else {
  await prisma.platformBranding.create({
    data: {
      platformName: "Novagates",
      supportEmail: "support@novagates.com",
      logoUrl: null,
      enableWhiteLabel: false,
      updatedByUserId: adminUser?.id || null,
    },
  });
}

// Platform Notifications
const existingNotifications = await prisma.platformNotifications.findFirst();
if (existingNotifications) {
  await prisma.platformNotifications.update({
    where: { id: existingNotifications.id },
    data: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      webhookAlerts: true,
      updatedByUserId: adminUser?.id || null,
    },
  });
} else {
  await prisma.platformNotifications.create({
    data: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      webhookAlerts: true,
      updatedByUserId: adminUser?.id || null,
    },
  });
}

console.log("✅ Platform Settings seeded successfully!");

// ===== ADMIN PERMISSIONS SEEDING =====
console.log("🔐 Seeding Admin Permissions...");

// Get all admin users
const adminUsers = await prisma.user.findMany({
  where: { role: "ADMIN" },
});

// Define admin permissions for each admin user
const adminPermissionsData = [];

for (const adminUser of adminUsers) {
  // Give full permissions to the first admin (super admin)
  if (adminUser.email === "admin@novagates.com") {
    const allPermissions = [
      "DASHBOARD_VIEW",
      "BRAND_MANAGEMENT",
      "USER_ANALYTICS",
      "TECHNOLOGY_CONTROL",
      "TECHNOLOGY_MANAGEMENT",
      "BILLING_REVENUE",
      "API_MANAGEMENT",
      "SYSTEM_LOGS",
      "SECURITY_CENTER",
      "PLATFORM_SETTINGS",
      "SUPPORT_CENTER",
      "USER_MANAGEMENT",
    ];

    for (const permissionType of allPermissions) {
      adminPermissionsData.push({
        userId: adminUser.id,
        permissionType: permissionType,
        granted: true,
        grantedBy: adminUser.id, // Self-granted for super admin
        grantedAt: new Date(),
        expiresAt: null, // No expiration for super admin
      });
    }
  } else {
    // Give limited permissions to other admins
    const limitedPermissions = [
      "DASHBOARD_VIEW",
      "BRAND_MANAGEMENT",
      "USER_ANALYTICS",
      "SYSTEM_LOGS",
      "SUPPORT_CENTER",
    ];

    for (const permissionType of limitedPermissions) {
      adminPermissionsData.push({
        userId: adminUser.id,
        permissionType: permissionType,
        granted: true,
        grantedBy:
          adminUsers.find((u) => u.email === "admin@novagates.com")?.id || null,
        grantedAt: new Date(),
        expiresAt: null,
      });
    }
  }
}

// Upsert admin permissions
for (const permissionData of adminPermissionsData) {
  await prisma.adminPermission.upsert({
    where: {
      userId_permissionType: {
        userId: permissionData.userId,
        permissionType: permissionData.permissionType,
      },
    },
    update: {
      granted: permissionData.granted,
      grantedBy: permissionData.grantedBy,
      grantedAt: permissionData.grantedAt,
      expiresAt: permissionData.expiresAt,
    },
    create: permissionData,
  });
}

console.log(
  `✅ Admin Permissions seeded successfully! Created ${adminPermissionsData.length} permissions`,
);

// ===== USER PERMISSIONS SEEDING =====
console.log("👥 Seeding User Permissions...");

// Get all brand manager users and their teams
const brandManagers = await prisma.user.findMany({
  where: { role: "BRAND_MANAGER" },
  include: {
    brand: {
      include: {
        teams: true,
      },
    },
  },
});

const userPermissionsData = [];

for (const brandManager of brandManagers) {
  if (brandManager.brand?.teams) {
    for (const team of brandManager.brand.teams) {
      // Give basic permissions to brand managers
      const basicPermissions = [
        "VIEW_PRODUCTS",
        "VIEW_BILLING",
        "VIEW_TEAM",
        "VIEW_ANALYTICS",
        "VIEW_SETTINGS",
      ];

      for (const permissionType of basicPermissions) {
        userPermissionsData.push({
          userId: brandManager.id,
          teamId: team.id,
          permissionType: permissionType,
          granted: true,
          grantedBy:
            adminUsers.find((u) => u.email === "admin@novagates.com")?.id ||
            null,
          grantedAt: new Date(),
          expiresAt: null,
        });
      }

      // Give edit permissions to team owners
      const teamUser = await prisma.teamUser.findFirst({
        where: {
          teamId: team.id,
          userId: brandManager.id,
          role: "OWNER",
        },
      });

      if (teamUser) {
        const editPermissions = [
          "EDIT_PRODUCTS",
          "EDIT_BILLING",
          "EDIT_TEAM",
          "EDIT_ANALYTICS",
          "EDIT_SETTINGS",
        ];

        for (const permissionType of editPermissions) {
          userPermissionsData.push({
            userId: brandManager.id,
            teamId: team.id,
            permissionType: permissionType,
            granted: true,
            grantedBy:
              adminUsers.find((u) => u.email === "admin@novagates.com")?.id ||
              null,
            grantedAt: new Date(),
            expiresAt: null,
          });
        }
      }
    }
  }
}

// Upsert user permissions
for (const permissionData of userPermissionsData) {
  await prisma.userPermission.upsert({
    where: {
      userId_teamId_permissionType: {
        userId: permissionData.userId,
        teamId: permissionData.teamId,
        permissionType: permissionData.permissionType,
      },
    },
    update: {
      granted: permissionData.granted,
      grantedBy: permissionData.grantedBy,
      grantedAt: permissionData.grantedAt,
      expiresAt: permissionData.expiresAt,
    },
    create: permissionData,
  });
}

console.log(
  `✅ User Permissions seeded successfully! Created ${userPermissionsData.length} permissions`,
);

// ===== COMPREHENSIVE USAGE DATA FOR SARAH MILLER (FREEMIUM PLAN) =====
console.log(
  "📊 Seeding comprehensive usage data for Sarah Miller (Freemium Plan)...",
);

// Find Sarah Miller's subscription
const sarahMiller = await prisma.user.findFirst({
  where: { email: "brand@example.com" },
});

if (sarahMiller) {
  const sarahSubscription = await prisma.subscription.findFirst({
    where: { userId: sarahMiller.id },
  });

  if (sarahSubscription) {
    // Get Freemium plan details
    const freemiumPlan = await prisma.servicePlan.findFirst({
      where: { name: "Freemium" },
    });

    // Define feature groups available for Freemium plan
    const freemiumFeatureGroups = [
      "virtual_try_on", // Virtual Try-On
      "makeup_tryon", // Makeup Try-On
      "accessories_tryon", // Accessories Try-On
    ];

    // Create PlanFeatureGroup for Freemium plan if not exists
    for (const groupKey of freemiumFeatureGroups) {
      const featureGroup = await prisma.featureGroup.findUnique({
        where: { key: groupKey },
      });

      if (featureGroup) {
        await prisma.planFeatureGroup.upsert({
          where: {
            planId_groupId: {
              planId: freemiumPlan.id,
              groupId: featureGroup.id,
            },
          },
          update: {
            isEnabled: true,
            requestLimit: 1000, // Freemium limit
            isUnlimited: false,
          },
          create: {
            planId: freemiumPlan.id,
            groupId: featureGroup.id,
            isEnabled: true,
            requestLimit: 1000, // Freemium limit
            isUnlimited: false,
          },
        });
      }
    }

    // Create comprehensive feature usage data for Freemium plan
    for (const groupKey of freemiumFeatureGroups) {
      const featureGroup = await prisma.featureGroup.findUnique({
        where: { key: groupKey },
      });

      if (featureGroup) {
        // Generate realistic usage data for freemium (lower limits)
        const usageCount = Math.floor(Math.random() * 500) + 50; // 50-550 usage
        const limit = 1000; // Freemium limit

        // Create feature usage with realistic creation dates (last 7 days)
        const createdAt = new Date(
          Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
        );

        await prisma.featureUsage.upsert({
          where: {
            subscriptionId_featureGroupKey: {
              subscriptionId: sarahSubscription.id,
              featureGroupKey: groupKey,
            },
          },
          update: {
            usageCount: usageCount,
            limit: limit,
            isEnabled: true,
          },
          create: {
            subscriptionId: sarahSubscription.id,
            featureGroupKey: groupKey,
            usageCount: usageCount,
            limit: limit,
            isEnabled: true,
            createdAt: createdAt,
          },
        });

        // Get features in this group
        const features = await prisma.feature.findMany({
          where: {
            category: {
              group: { key: groupKey },
            },
          },
          include: {
            category: {
              include: { group: true },
            },
          },
        });

        // Create user feature usage data for each feature
        for (const feature of features) {
          const featureUsage = Math.floor(Math.random() * 200) + 20; // 20-220 usage

          await prisma.userFeatureUsage.upsert({
            where: {
              subscriptionId_featureKey: {
                subscriptionId: sarahSubscription.id,
                featureKey: feature.key,
              },
            },
            update: {
              usageCount: featureUsage,
              isEnabled: true,
            },
            create: {
              subscriptionId: sarahSubscription.id,
              featureKey: feature.key,
              usageCount: featureUsage,
              isEnabled: true,
            },
          });
        }

        // Create category usage data
        const categories = await prisma.featureCategory.findMany({
          where: { group: { key: groupKey } },
        });

        for (const category of categories) {
          const categoryUsage = Math.floor(Math.random() * 150) + 15; // 15-165 usage

          await prisma.userCategoryUsage.upsert({
            where: {
              subscriptionId_categoryKey: {
                subscriptionId: sarahSubscription.id,
                categoryKey: category.key,
              },
            },
            update: {
              usageCount: categoryUsage,
              isEnabled: true,
            },
            create: {
              subscriptionId: sarahSubscription.id,
              categoryKey: category.key,
              usageCount: categoryUsage,
              isEnabled: true,
            },
          });
        }

        // Create UsageLog entries for recent activities (last 7 days)
        for (let i = 0; i < 20; i++) {
          // Create 20 recent activities
          const usageDate = new Date(
            Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
          );
          const usageAmount = Math.floor(Math.random() * 10) + 1; // 1-10 usage per call

          await prisma.usageLog.create({
            data: {
              subscriptionId: sarahSubscription.id,
              featureGroupKey: groupKey,
              featureKey:
                features.length > 0
                  ? features[Math.floor(Math.random() * features.length)].key
                  : null,
              categoryKey:
                categories.length > 0
                  ? categories[Math.floor(Math.random() * categories.length)]
                      .key
                  : null,
              usageCount: usageAmount,
              usageDate: usageDate,
              ipAddress: "192.168.1." + Math.floor(Math.random() * 255),
              userAgent:
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
              endpoint: "/api/usage-management",
              responseTime: Math.floor(Math.random() * 500) + 100, // 100-600ms
              statusCode: 200,
              errorMessage: null,
            },
          });
        }

        // Create DailyUsage entries for Conversion Rate Trends (last 30 days)
        for (let day = 29; day >= 0; day--) {
          const usageDate = new Date();
          usageDate.setDate(usageDate.getDate() - day);

          // Generate realistic daily data for conversion rate calculation
          const totalUsers = Math.floor(Math.random() * 200) + 50; // 50-250 users per day
          const totalBuyers = Math.floor(Math.random() * 50) + 10; // 10-60 buyers per day
          const totalUsage = Math.floor(totalUsers * 2.5); // 2.5 usage per user
          const uniqueUsers = Math.floor(totalUsers * 0.7); // 70% unique users
          const avgResponseTime = Math.floor(Math.random() * 300) + 100; // 100-400ms
          const errorCount = Math.floor(Math.random() * 10) + 1; // 1-11 errors

          await prisma.dailyUsage.upsert({
            where: {
              subscriptionId_featureGroupKey_usageDate: {
                subscriptionId: sarahSubscription.id,
                featureGroupKey: groupKey,
                usageDate: usageDate,
              },
            },
            update: {
              totalUsage: totalUsage,
              uniqueUsers: uniqueUsers,
              avgResponseTime: avgResponseTime,
              errorCount: errorCount,
            },
            create: {
              subscriptionId: sarahSubscription.id,
              featureGroupKey: groupKey,
              usageDate: usageDate,
              totalUsage: totalUsage,
              uniqueUsers: uniqueUsers,
              avgResponseTime: avgResponseTime,
              errorCount: errorCount,
            },
          });

          // Create ConversionRate entries for real conversion rate calculation
          const conversionRate =
            totalUsers > 0 ? (totalBuyers / totalUsers) * 100 : 0;

          await prisma.conversionRate.upsert({
            where: {
              subscriptionId_featureGroupKey_conversionDate: {
                subscriptionId: sarahSubscription.id,
                featureGroupKey: groupKey,
                conversionDate: usageDate,
              },
            },
            update: {
              totalUsers: totalUsers,
              totalBuyers: totalBuyers,
              conversionRate: conversionRate,
              totalUsage: totalUsage,
              uniqueUsers: uniqueUsers,
            },
            create: {
              subscriptionId: sarahSubscription.id,
              featureGroupKey: groupKey,
              conversionDate: usageDate,
              totalUsers: totalUsers,
              totalBuyers: totalBuyers,
              conversionRate: conversionRate,
              totalUsage: totalUsage,
              uniqueUsers: uniqueUsers,
            },
          });
        }
      }
    }

    // Update subscription with realistic freemium usage data
    const totalUsage = await prisma.featureUsage.aggregate({
      where: { subscriptionId: sarahSubscription.id },
      _sum: { usageCount: true },
    });

    await prisma.subscription.update({
      where: { id: sarahSubscription.id },
      data: {
        currentUsage: totalUsage._sum.usageCount || 0,
        currentTryons: Math.floor(Math.random() * 300) + 50, // 50-350 tryons
        currentAnalysis: 0, // Freemium doesn't have skin analysis
        currentSimulations: 0, // Freemium doesn't have simulations
        currentSKUs: Math.floor(Math.random() * 8) + 2, // 2-10 SKUs (freemium limit)
        currentUniqueUsers: Math.floor(Math.random() * 20) + 5, // 5-25 unique users
      },
    });

    console.log(
      `✅ Created comprehensive freemium usage data for Sarah Miller (${totalUsage._sum.usageCount || 0} total API calls)`,
    );
    console.log(
      `📊 Freemium Plan Features: ${freemiumFeatureGroups.join(", ")}`,
    );
    console.log(`💰 Plan: Freemium (Free - 14 days trial)`);
  } else {
    console.log("⚠️ Sarah Miller subscription not found");
  }
} else {
  console.log("⚠️ Sarah Miller user not found");
}

// ===== PRODUCTS SEEDING =====
console.log("📦 Seeding Products...");

// Get Sarah Miller's subscription for product seeding
const sarahUser = await prisma.user.findUnique({
  where: { email: "brand@example.com" },
});

if (sarahUser) {
  const sarahSubscription = await prisma.subscription.findFirst({
    where: { userId: sarahUser.id, status: "ACTIVE" },
  });

  if (sarahSubscription) {
    // Create sample products for Sarah Miller
    const products = [
      {
        name: "Luxury Foundation SPF 30",
        category: "Foundation",
        price: 45.0,
        stock: 234,
        sales: 1247,
        rating: 4.8,
        tryOnRate: 32.0,
        conversionRate: 18.5,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Matte Red Lipstick",
        category: "Lipstick",
        price: 28.0,
        stock: 156,
        sales: 2341,
        rating: 4.9,
        tryOnRate: 45.0,
        conversionRate: 24.2,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Hydrating Face Serum",
        category: "Skincare",
        price: 65.0,
        stock: 89,
        sales: 892,
        rating: 4.7,
        tryOnRate: 12.0,
        conversionRate: 31.8,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Waterproof Mascara",
        category: "Mascara",
        price: 32.0,
        stock: 201,
        sales: 1456,
        rating: 4.6,
        tryOnRate: 28.0,
        conversionRate: 22.1,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Natural Blush Palette",
        category: "Blush",
        price: 38.0,
        stock: 167,
        sales: 1103,
        rating: 4.5,
        tryOnRate: 35.0,
        conversionRate: 19.8,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Anti-Aging Eye Cream",
        category: "Skincare",
        price: 78.0,
        stock: 92,
        sales: 756,
        rating: 4.9,
        tryOnRate: 8.0,
        conversionRate: 42.5,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Glossy Lip Balm",
        category: "Lipstick",
        price: 22.0,
        stock: 298,
        sales: 1892,
        rating: 4.4,
        tryOnRate: 52.0,
        conversionRate: 16.3,
        subscriptionId: sarahSubscription.id,
      },
      {
        name: "Mineral Powder Foundation",
        category: "Foundation",
        price: 42.0,
        stock: 145,
        sales: 1345,
        rating: 4.6,
        tryOnRate: 38.0,
        conversionRate: 20.1,
        subscriptionId: sarahSubscription.id,
      },
    ];

    // Create products
    for (const productData of products) {
      const product = await prisma.product.create({
        data: productData,
      });

      // Create product usage data for the last 30 days
      for (let i = 0; i < 30; i++) {
        const usageDate = new Date();
        usageDate.setDate(usageDate.getDate() - i);

        // Generate random usage data
        const dailyViews = Math.floor(Math.random() * 50) + 10;
        const dailyTryOns = Math.floor(
          dailyViews * (productData.tryOnRate / 100),
        );
        const dailyPurchases = Math.floor(
          dailyTryOns * (productData.conversionRate / 100),
        );

        // Create sample customers for this subscription
        const customers = await prisma.customer.findMany({
          where: { subscriptionId: sarahSubscription.id },
          take: 5,
        });

        // If no customers exist, create some sample customers
        let sampleCustomers = customers;
        if (customers.length === 0) {
          const newCustomers = await prisma.customer.createMany({
            data: [
              {
                name: "Sarah's Customer 1",
                email: "customer1@lunaskincare.com",
                age: 25,
                gender: "Female",
                location: "Jakarta",
                subscriptionId: sarahSubscription.id,
                totalSessions: 0,
                avgSessionDuration: 0,
                totalTryOns: 0,
                totalPurchases: 0,
                conversionRate: 0,
                segment: "New User",
              },
              {
                name: "Sarah's Customer 2",
                email: "customer2@lunaskincare.com",
                age: 30,
                gender: "Female",
                location: "Surabaya",
                subscriptionId: sarahSubscription.id,
                totalSessions: 0,
                avgSessionDuration: 0,
                totalTryOns: 0,
                totalPurchases: 0,
                conversionRate: 0,
                segment: "New User",
              },
              {
                name: "Sarah's Customer 3",
                email: "customer3@lunaskincare.com",
                age: 28,
                gender: "Female",
                location: "Bandung",
                subscriptionId: sarahSubscription.id,
                totalSessions: 0,
                avgSessionDuration: 0,
                totalTryOns: 0,
                totalPurchases: 0,
                conversionRate: 0,
                segment: "New User",
              },
            ],
          });

          sampleCustomers = await prisma.customer.findMany({
            where: { subscriptionId: sarahSubscription.id },
            take: 5,
          });
        }

        // Create view events
        for (let j = 0; j < dailyViews; j++) {
          const randomCustomer =
            sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
          await prisma.productUsage.create({
            data: {
              productId: product.id,
              customerId: randomCustomer.id,
              eventType: "view",
              createdAt: usageDate,
            },
          });
        }

        // Create try-on events
        for (let j = 0; j < dailyTryOns; j++) {
          const randomCustomer =
            sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
          await prisma.productUsage.create({
            data: {
              productId: product.id,
              customerId: randomCustomer.id,
              eventType: "try_on",
              createdAt: usageDate,
            },
          });
        }

        // Create purchase events
        for (let j = 0; j < dailyPurchases; j++) {
          const randomCustomer =
            sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
          await prisma.productUsage.create({
            data: {
              productId: product.id,
              customerId: randomCustomer.id,
              eventType: "purchase",
              createdAt: usageDate,
            },
          });
        }
      }
    }

    console.log(
      `✅ Created ${products.length} products with usage data for Sarah Miller`,
    );
  } else {
    console.log("⚠️ Sarah Miller subscription not found for product seeding");
  }
} else {
  console.log("⚠️ Sarah Miller user not found for product seeding");
}

// ===== SDK SEEDING =====
console.log("📱 Seeding SDKs...");

// Create SDKs (global, not tied to specific subscription)
const sdks = [
  {
    name: "Virtual Try-On SDK",
    version: "v2.1.0",
    size: "45 KB",
    downloads: "12.4K",
    description:
      "Complete SDK for Virtual Try-On features including Makeup Try-On and Accessories Try-On",
    language: "JavaScript",
    lastUpdated: "2 days ago",
    downloadUrl: "/downloads/novagates-virtual-tryon-sdk-v2.1.0.zip",
    documentationUrl: "https://docs.novagates.com/virtual-tryon",
    githubUrl: "https://github.com/novagates/virtual-tryon-sdk",
  },
  {
    name: "Skin Analysis SDK",
    version: "v1.8.2",
    size: "78 KB",
    downloads: "8.2K",
    description: "Advanced SDK for Skin Analysis and Skin Simulation features",
    language: "React Native",
    lastUpdated: "1 week ago",
    downloadUrl: "/downloads/novagates-skin-analysis-sdk-v1.8.2.zip",
    documentationUrl: "https://docs.novagates.com/skin-analysis",
    githubUrl: "https://github.com/novagates/skin-analysis-sdk",
  },
  {
    name: "Face Analyzer SDK",
    version: "v1.5.1",
    size: "32 KB",
    downloads: "5.7K",
    description:
      "Comprehensive SDK for Face Analyzer and Personality Finder features",
    language: "Node.js",
    lastUpdated: "3 days ago",
    downloadUrl: "/downloads/novagates-face-analyzer-sdk-v1.5.1.zip",
    documentationUrl: "https://docs.novagates.com/face-analyzer",
    githubUrl: "https://github.com/novagates/face-analyzer-sdk",
  },
  {
    name: "Smart Beauty Mirror SDK",
    version: "v1.3.0",
    size: "28 KB",
    downloads: "3.1K",
    description:
      "SDK for Smart Beauty Mirror with AR capabilities and 3D view features",
    language: "Python",
    lastUpdated: "1 week ago",
    downloadUrl: "/downloads/novagates-smart-mirror-sdk-v1.3.0.zip",
    documentationUrl: "https://docs.novagates.com/smart-mirror",
    githubUrl: "https://github.com/novagates/smart-mirror-sdk",
  },
];

// Create SDKs
for (const sdkData of sdks) {
  await prisma.sDK.create({
    data: sdkData,
  });
}

// Create code examples
const codeExamples = [
  {
    language: "javascript",
    title: "JavaScript SDK Example",
    code: `// Initialize Novagates SDK
import { NovagatesSDK } from '@novagates/beauty-sdk';

const sdk = new NovagatesSDK({
  apiKey: 'your-api-key',
  environment: 'production'
});

// Virtual Try-On
const tryOnResult = await sdk.virtualTryOn({
  imageUrl: 'user-photo.jpg',
  productId: 'lipstick-red-001',
  type: 'lipstick'
});

console.log(tryOnResult);`,
    description: "Complete JavaScript SDK for web applications",
  },
  {
    language: "react",
    title: "React SDK Example",
    code: `import React, { useState } from 'react';
import { useNovagatesSDK } from '@novagates/react-sdk';

function VirtualTryOn() {
  const { virtualTryOn, loading } = useNovagatesSDK();
  const [result, setResult] = useState(null);

  const handleTryOn = async (imageFile, productId) => {
    const result = await virtualTryOn({
      image: imageFile,
      productId,
      type: 'lipstick'
    });
    setResult(result);
  };

  return (
    <div>
      {/* Your try-on component */}
    </div>
  );
}`,
    description: "Native mobile SDK for React Native apps",
  },
  {
    language: "nodejs",
    title: "Node.js SDK Example",
    code: `const { NovagatesSDK } = require('@novagates/node-sdk');

const sdk = new NovagatesSDK({
  apiKey: process.env.NOVAGATES_API_KEY,
  environment: 'production'
});

// Skin Analysis
app.post('/analyze-skin', async (req, res) => {
  try {
    const analysis = await sdk.skinAnalysis({
      imageUrl: req.body.imageUrl,
      analysisType: 'comprehensive'
    });

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});`,
    description: "Server-side SDK for Node.js applications",
  },
  {
    language: "python",
    title: "Python SDK Example",
    code: `from novagates_sdk import NovagatesSDK

# Initialize SDK
sdk = NovagatesSDK(
    api_key="your-api-key",
    environment="production"
)

# Skin tone analysis
def analyze_skin_tone(image_path):
    result = sdk.skin_tone_finder(
        image_path=image_path,
        analysis_depth="detailed"
    )
    return result

# Usage
skin_tone = analyze_skin_tone("user_photo.jpg")
print(f"Skin tone: {skin_tone['tone']}")
print(f"Undertone: {skin_tone['undertone']}")`,
    description: "Python SDK for AI/ML integrations",
  },
];

// Create code examples
for (const codeExampleData of codeExamples) {
  await prisma.codeExample.create({
    data: codeExampleData,
  });
}

// Create documentation
const documentation = [
  {
    title: "Getting Started",
    description: "Quick start guide and basic setup instructions",
    url: "https://docs.novagates.com/getting-started",
    category: "Getting Started",
  },
  {
    title: "API Reference",
    description: "Complete API documentation and method references",
    url: "https://docs.novagates.com/api-reference",
    category: "API Reference",
  },
  {
    title: "Best Practices",
    description: "Implementation guidelines and optimization tips",
    url: "https://docs.novagates.com/best-practices",
    category: "Best Practices",
  },
];

// Create documentation
for (const docData of documentation) {
  await prisma.documentation.create({
    data: docData,
  });
}

console.log(
  `✅ Created ${sdks.length} SDKs, ${codeExamples.length} code examples, and ${documentation.length} documentation items`,
);

// ===== REPORTS SEEDING =====
console.log("📊 Seeding Reports...");

// Get Sarah Miller's subscription for report seeding
const sarahUserForReports = await prisma.user.findUnique({
  where: { email: "brand@example.com" },
});

if (sarahUserForReports) {
  const sarahSubscriptionForReports = await prisma.subscription.findFirst({
    where: { userId: sarahUserForReports.id, status: "ACTIVE" },
  });

  if (sarahSubscriptionForReports) {
    // Create sample reports for Sarah Miller
    const reports = [
      {
        name: "Monthly Analytics Report",
        type: "Analytics",
        date: "Dec 2024",
        status: "Ready",
        size: "2.4 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: "/reports/monthly-analytics-dec-2024.pdf",
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        metadata: {
          period: "December 2024",
          metrics: ["usage", "conversion", "revenue"],
          format: "PDF",
        },
      },
      {
        name: "Customer Behavior Analysis",
        type: "Customer",
        date: "Dec 2024",
        status: "Ready",
        size: "1.8 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: "/reports/customer-behavior-dec-2024.pdf",
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        metadata: {
          period: "December 2024",
          metrics: ["demographics", "behavior", "segmentation"],
          format: "PDF",
        },
      },
      {
        name: "Product Performance Report",
        type: "Product",
        date: "Nov 2024",
        status: "Ready",
        size: "3.2 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: "/reports/product-performance-nov-2024.pdf",
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        metadata: {
          period: "November 2024",
          metrics: ["sales", "performance", "ai_impact"],
          format: "PDF",
        },
      },
      {
        name: "Technology Usage Summary",
        type: "Technology",
        date: "Nov 2024",
        status: "Processing",
        size: "1.5 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: null,
        expiresAt: null,
        metadata: {
          period: "November 2024",
          metrics: ["usage", "performance", "errors"],
          format: "PDF",
        },
      },
      {
        name: "Weekly Performance Summary",
        type: "Analytics",
        date: "Week 52, 2024",
        status: "Ready",
        size: "0.8 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: "/reports/weekly-performance-week52-2024.pdf",
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        metadata: {
          period: "Week 52, 2024",
          metrics: ["weekly_metrics", "trends"],
          format: "PDF",
        },
      },
      {
        name: "Quarterly Business Review",
        type: "Analytics",
        date: "Q4 2024",
        status: "Ready",
        size: "4.1 MB",
        subscriptionId: sarahSubscriptionForReports.id,
        fileUrl: "/reports/quarterly-review-q4-2024.pdf",
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
        metadata: {
          period: "Q4 2024",
          metrics: ["business_overview", "financials", "strategy"],
          format: "PDF",
        },
      },
    ];

    // Create reports
    for (const reportData of reports) {
      await prisma.report.create({
        data: reportData,
      });
    }

    // Create scheduled reports
    const scheduledReports = [
      {
        name: "Weekly Performance Summary",
        frequency: "Weekly",
        nextRun: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
        subscriptionId: sarahSubscriptionForReports.id,
        isActive: true,
        lastRun: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last week
      },
      {
        name: "Monthly Analytics Deep Dive",
        frequency: "Monthly",
        nextRun: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Next month
        subscriptionId: sarahSubscriptionForReports.id,
        isActive: true,
        lastRun: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last month
      },
      {
        name: "Quarterly Business Review",
        frequency: "Quarterly",
        nextRun: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // Next quarter
        subscriptionId: sarahSubscriptionForReports.id,
        isActive: true,
        lastRun: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last quarter
      },
    ];

    // Create scheduled reports
    for (const scheduledReportData of scheduledReports) {
      await prisma.scheduledReport.create({
        data: scheduledReportData,
      });
    }

    console.log(
      `✅ Created ${reports.length} reports and ${scheduledReports.length} scheduled reports for Sarah Miller`,
    );
  } else {
    console.log("⚠️ Sarah Miller subscription not found for report seeding");
  }
} else {
  console.log("⚠️ Sarah Miller user not found for report seeding");
}

// ===== CUSTOMERS SEEDING =====
console.log("👥 Seeding Customers...");

// Get Sarah Miller's subscription for customer seeding
const sarahUserForCustomers = await prisma.user.findUnique({
  where: { email: "brand@example.com" },
});

if (sarahUserForCustomers) {
  const sarahSubscriptionForCustomers = await prisma.subscription.findFirst({
    where: { userId: sarahUserForCustomers.id, status: "ACTIVE" },
  });

  if (sarahSubscriptionForCustomers) {
    // Create sample customers for Sarah Miller
    const customers = [
      {
        name: "Emma Johnson",
        email: "emma.johnson@email.com",
        age: 28,
        gender: "Female",
        location: "Jakarta, Indonesia",
        totalSessions: 45,
        avgSessionDuration: 285, // 4m 45s
        totalTryOns: 67,
        totalPurchases: 12,
        conversionRate: 17.9,
        segment: "Active Users",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Michael Chen",
        email: "michael.chen@email.com",
        age: 32,
        gender: "Male",
        location: "Bandung, Indonesia",
        totalSessions: 23,
        avgSessionDuration: 198, // 3m 18s
        totalTryOns: 34,
        totalPurchases: 8,
        conversionRate: 23.5,
        segment: "High Value",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Sarah Williams",
        email: "sarah.williams@email.com",
        age: 25,
        gender: "Female",
        location: "Surabaya, Indonesia",
        totalSessions: 12,
        avgSessionDuration: 145, // 2m 25s
        totalTryOns: 8,
        totalPurchases: 2,
        conversionRate: 25.0,
        segment: "New User",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "David Rodriguez",
        email: "david.rodriguez@email.com",
        age: 29,
        gender: "Male",
        location: "Medan, Indonesia",
        totalSessions: 38,
        avgSessionDuration: 320, // 5m 20s
        totalTryOns: 52,
        totalPurchases: 9,
        conversionRate: 17.3,
        segment: "Active Users",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Lisa Thompson",
        email: "lisa.thompson@email.com",
        age: 35,
        gender: "Female",
        location: "Semarang, Indonesia",
        totalSessions: 19,
        avgSessionDuration: 165, // 2m 45s
        totalTryOns: 28,
        totalPurchases: 7,
        conversionRate: 25.0,
        segment: "High Value",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "James Wilson",
        email: "james.wilson@email.com",
        age: 27,
        gender: "Male",
        location: "Yogyakarta, Indonesia",
        totalSessions: 8,
        avgSessionDuration: 120, // 2m
        totalTryOns: 5,
        totalPurchases: 1,
        conversionRate: 20.0,
        segment: "New User",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Amanda Davis",
        email: "amanda.davis@email.com",
        age: 31,
        gender: "Female",
        location: "Malang, Indonesia",
        totalSessions: 52,
        avgSessionDuration: 275, // 4m 35s
        totalTryOns: 78,
        totalPurchases: 15,
        conversionRate: 19.2,
        segment: "Active Users",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Robert Brown",
        email: "robert.brown@email.com",
        age: 33,
        gender: "Male",
        location: "Palembang, Indonesia",
        totalSessions: 15,
        avgSessionDuration: 180, // 3m
        totalTryOns: 22,
        totalPurchases: 6,
        conversionRate: 27.3,
        segment: "High Value",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Jennifer Lee",
        email: "jennifer.lee@email.com",
        age: 26,
        gender: "Female",
        location: "Makassar, Indonesia",
        totalSessions: 6,
        avgSessionDuration: 95, // 1m 35s
        totalTryOns: 3,
        totalPurchases: 0,
        conversionRate: 0.0,
        segment: "New User",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
      {
        name: "Christopher Garcia",
        email: "christopher.garcia@email.com",
        age: 30,
        gender: "Male",
        location: "Balikpapan, Indonesia",
        totalSessions: 41,
        avgSessionDuration: 310, // 5m 10s
        totalTryOns: 61,
        totalPurchases: 11,
        conversionRate: 18.0,
        segment: "Active Users",
        subscriptionId: sarahSubscriptionForCustomers.id,
      },
    ];

    // Create customers
    for (const customerData of customers) {
      const customer = await prisma.customer.create({
        data: customerData,
      });

      // Create customer sessions for the last 30 days
      for (let i = 0; i < customerData.totalSessions; i++) {
        const sessionDate = new Date();
        sessionDate.setDate(
          sessionDate.getDate() - Math.floor(Math.random() * 30),
        );

        const sessionDuration = Math.floor(Math.random() * 200) + 60; // 1-4 minutes
        const pageViews = Math.floor(Math.random() * 15) + 3;
        const tryOns = Math.floor(Math.random() * 8) + 1;
        const purchases = Math.floor(Math.random() * 3);

        await prisma.customerSession.create({
          data: {
            customerId: customer.id,
            startTime: sessionDate,
            endTime: new Date(sessionDate.getTime() + sessionDuration * 1000),
            duration: sessionDuration,
            pageViews: pageViews,
            tryOns: tryOns,
            purchases: purchases,
          },
        });
      }
    }

    console.log(
      `✅ Created ${customers.length} customers with session data for Sarah Miller`,
    );
  } else {
    console.log("⚠️ Sarah Miller subscription not found for customer seeding");
  }
} else {
  console.log("⚠️ Sarah Miller user not found for customer seeding");
}

// ===== NOTIFICATIONS SEEDING =====
console.log("🔔 Seeding Notifications...");

// Sample notifications data
const sampleNotifications = [
  {
    type: "SUCCESS",
    category: "API_ALERT",
    title: "API Integration Successful",
    message:
      "Your new API integration has been successfully configured and is now active.",
  },
  {
    type: "WARNING",
    category: "USAGE_ALERT",
    title: "Usage Limit Warning",
    message:
      "You've reached 80% of your monthly API call limit. Consider upgrading your plan.",
  },
  {
    type: "INFO",
    category: "PRODUCT_UPDATE",
    title: "New Feature Available",
    message:
      "Virtual Try-On feature is now available in your dashboard. Check it out!",
  },
  {
    type: "ERROR",
    category: "BILLING_ALERT",
    title: "Payment Failed",
    message:
      "Your payment for this month's subscription failed. Please update your payment method.",
  },
  {
    type: "SUCCESS",
    category: "SECURITY_ALERT",
    title: "Security Update",
    message: "Your account security settings have been updated successfully.",
  },
  {
    type: "INFO",
    category: "SYSTEM",
    title: "System Maintenance",
    message:
      "Scheduled maintenance will occur tonight at 2 AM UTC. Service may be temporarily unavailable.",
  },
  {
    type: "WARNING",
    category: "API_ALERT",
    title: "API Rate Limit Approaching",
    message:
      "You are approaching your API rate limit. Consider implementing rate limiting in your application.",
  },
  {
    type: "SUCCESS",
    category: "BILLING_ALERT",
    title: "Payment Successful",
    message:
      "Your monthly subscription payment has been processed successfully.",
  },
];

// Get all users
const allUsers = await prisma.user.findMany();

if (allUsers.length > 0) {
  // Create notifications for each user
  for (const user of allUsers) {
    // Create 3-8 random notifications per user
    const numNotifications = Math.floor(Math.random() * 6) + 3;
    const shuffledNotifications = sampleNotifications.sort(
      () => 0.5 - Math.random(),
    );

    for (let i = 0; i < numNotifications; i++) {
      const notification = shuffledNotifications[i];

      // Randomize read status (70% unread, 30% read)
      const isRead = Math.random() > 0.7;
      const readAt = isRead
        ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
        : null;

      // Randomize creation time (within last 7 days)
      const createdAt = new Date(
        Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
      );

      await prisma.notification.create({
        data: {
          userId: user.id,
          type: notification.type,
          category: notification.category,
          title: notification.title,
          message: notification.message,
          read: isRead,
          readAt: readAt,
          createdAt: createdAt,
        },
      });
    }
  }

  // Log statistics
  const totalNotifications = await prisma.notification.count();
  const unreadNotifications = await prisma.notification.count({
    where: { read: false },
  });

  console.log(`✅ Created notifications for ${allUsers.length} users`);
  console.log(`📊 Total notifications: ${totalNotifications}`);
  console.log(`📊 Unread notifications: ${unreadNotifications}`);
} else {
  console.log("⚠️ No users found. Skipping notifications seeding.");
}

// Seed UsageLog data dengan device type (OPTIMIZED)
console.log("🌐 Seeding UsageLog data dengan device type...");

const subscriptions = await prisma.subscription.findMany({
  where: { status: "ACTIVE" },
});

if (subscriptions.length > 0) {
  // Generate usage log data for the last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Prepare all data first, then batch insert
  const usageLogData = [];

  for (const subscription of subscriptions) {
    // Generate data for each day in the last 30 days
    for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
      const currentDate = new Date(thirtyDaysAgo);
      currentDate.setDate(currentDate.getDate() + dayOffset);

      // Generate data for each hour (0-23) dengan variasi
      for (let hour = 0; hour < 24; hour++) {
        const usageDate = new Date(currentDate);
        usageDate.setHours(hour, 0, 0, 0);

        // Peak hours: 9 AM - 6 PM (higher usage)
        const isPeakHour = hour >= 9 && hour <= 18;
        const baseUsage = isPeakHour ? 15 : 5; // Lebih sedikit per log entry
        const randomFactor = 0.5 + Math.random(); // 0.5 to 1.5

        const totalUsage = Math.floor(baseUsage * randomFactor);

        // Generate individual log entries
        for (let i = 0; i < totalUsage; i++) {
          // Device distribution (realistic mobile vs desktop ratio)
          const deviceRandom = Math.random();
          let deviceType;
          let userAgent;

          if (deviceRandom < 0.7) {
            deviceType = "mobile";
            userAgent =
              "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15";
          } else if (deviceRandom < 0.9) {
            deviceType = "desktop";
            userAgent =
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
          } else {
            deviceType = "tablet";
            userAgent =
              "Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X) AppleWebKit/605.1.15";
          }

          // API performance data
          const responseTime = Math.floor(200 + Math.random() * 300); // 200-500ms
          const isSuccess = Math.random() > 0.02; // 98% success rate
          const errorMessage = isSuccess ? null : "API timeout or error";

          // Add to batch data instead of individual create
          usageLogData.push({
            subscriptionId: subscription.id,
            featureGroupKey: "makeup_tryon", // Default feature group
            deviceType: deviceType,
            userAgent: userAgent,
            responseTime: responseTime,
            statusCode: isSuccess ? 200 : 500,
            errorMessage: errorMessage,
            country: "Indonesia",
            city: "Jakarta",
            ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            usageDate: usageDate,
            createdAt: usageDate,
          });
        }
      }
    }
  }

  // Batch insert all data at once
  console.log(`📦 Batch inserting ${usageLogData.length} usage log entries...`);

  // Insert in chunks of 1000 to avoid memory issues
  const chunkSize = 1000;
  for (let i = 0; i < usageLogData.length; i += chunkSize) {
    const chunk = usageLogData.slice(i, i + chunkSize);
    await prisma.usageLog.createMany({
      data: chunk,
    });
    console.log(
      `✅ Inserted chunk ${Math.floor(i / chunkSize) + 1}/${Math.ceil(usageLogData.length / chunkSize)}`,
    );
  }

  console.log(
    `✅ Created UsageLog data dengan device type untuk ${subscriptions.length} subscriptions`,
  );
} else {
  console.log("⚠️ No active subscriptions found. Skipping UsageLog seeding.");
}

// ===== TEAM-BASED SUBSCRIPTION SEEDING =====
async function seedTeamBasedSubscription() {
  console.log("👥 Seeding Team-Based Subscription System...");

  const password = "password123";
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create team users
  const teamUsers = await prisma.user.createMany({
    data: [
      {
        name: "Alex Johnson",
        email: "alex.johnson@team.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Team Beauty Co",
        phone: "+628111111112",
        industry: "Beauty",
        country: "Indonesia",
        consultation: false,
        emailVerified: new Date(),
      },
      {
        name: "Maria Garcia",
        email: "maria.garcia@team.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Team Beauty Co",
        phone: "+628111111113",
        industry: "Beauty",
        country: "Indonesia",
        consultation: false,
        emailVerified: new Date(),
      },
      {
        name: "David Chen",
        email: "david.chen@team.com",
        password: hashedPassword,
        role: "BRAND_MANAGER",
        companyName: "Team Beauty Co",
        phone: "+628111111114",
        industry: "Beauty",
        country: "Indonesia",
        consultation: false,
        emailVerified: new Date(),
      },
    ],
    skipDuplicates: true,
  });

  // Get team users
  const teamUserList = await prisma.user.findMany({
    where: {
      email: {
        in: [
          "alex.johnson@team.com",
          "maria.garcia@team.com",
          "david.chen@team.com",
        ],
      },
    },
  });

  if (teamUserList.length > 0) {
    const teamOwner = teamUserList[0]; // Alex Johnson as team owner

    // Create team
    const team = await prisma.team.create({
      data: {
        name: "Beauty Marketing Team",
        slug: "beauty-marketing-team",
        description: "Professional beauty marketing team for brand management",
        maxMembers: 10,
        isActive: true,
      },
    });

    // Create team subscription (using existing premium plan)
    const premiumPlan = await prisma.servicePlan.findFirst({
      where: { name: "Annual Premium Plan" },
    });

    if (premiumPlan) {
      const teamSubscription = await prisma.subscription.create({
        data: {
          userId: teamOwner.id,
          teamId: team.id,
          planId: premiumPlan.id,
          status: "ACTIVE",
          startDate: new Date(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
          requestLimit: 10000,
          currentUsage: 0,
          currentSKUs: 0,
          currentTryons: 0,
          currentAnalysis: 0,
          currentSimulations: 0,
          currentUniqueUsers: 0,
          isTrial: false,
        },
      });

      // Update team with subscription
      await prisma.team.update({
        where: { id: team.id },
        data: { subscriptionId: teamSubscription.id },
      });

      // Add team members
      const teamMembers = [
        { user: teamUserList[0], role: "OWNER" }, // Alex Johnson - Owner
        { user: teamUserList[1], role: "ADMIN" }, // Maria Garcia - Admin
        { user: teamUserList[2], role: "MEMBER" }, // David Chen - Member
      ];

      for (const member of teamMembers) {
        await prisma.teamUser.create({
          data: {
            teamId: team.id,
            userId: member.user.id,
            role: member.role,
            isActive: true,
            acceptedAt: new Date(),
          },
        });
      }

      // Create team brand
      const teamBrand = await prisma.brand.create({
        data: {
          name: "Team Beauty Brand",
          slug: "team-beauty-brand",
          description: "Shared brand for team collaboration",
          website: "https://teambeauty.com",
          userId: teamOwner.id,
          teamId: team.id,
          isActive: true,
        },
      });

      // Create team products
      const teamProducts = [
        {
          name: "Team Lipstick Collection",
          category: "Makeup",
          price: 250000,
          stock: 100,
          sales: 0,
          rating: 0,
          tryOnRate: 0,
          conversionRate: 0,
          subscriptionId: teamSubscription.id,
        },
        {
          name: "Team Foundation Set",
          category: "Makeup",
          price: 350000,
          stock: 50,
          sales: 0,
          rating: 0,
          tryOnRate: 0,
          conversionRate: 0,
          subscriptionId: teamSubscription.id,
        },
        {
          name: "Team Skincare Kit",
          category: "Skincare",
          price: 450000,
          stock: 75,
          sales: 0,
          rating: 0,
          tryOnRate: 0,
          conversionRate: 0,
          subscriptionId: teamSubscription.id,
        },
      ];

      await prisma.product.createMany({
        data: teamProducts,
        skipDuplicates: true,
      });

      // Create team customers
      const teamCustomers = [
        {
          name: "Team Customer 1",
          email: "customer1@teambeauty.com",
          age: 25,
          gender: "Female",
          location: "Jakarta",
          subscriptionId: teamSubscription.id,
          totalSessions: 0,
          avgSessionDuration: 0,
          totalTryOns: 0,
          totalPurchases: 0,
          conversionRate: 0,
          segment: "New User",
        },
        {
          name: "Team Customer 2",
          email: "customer2@teambeauty.com",
          age: 30,
          gender: "Female",
          location: "Surabaya",
          subscriptionId: teamSubscription.id,
          totalSessions: 0,
          avgSessionDuration: 0,
          totalTryOns: 0,
          totalPurchases: 0,
          conversionRate: 0,
          segment: "New User",
        },
        {
          name: "Team Customer 3",
          email: "customer3@teambeauty.com",
          age: 28,
          gender: "Female",
          location: "Bandung",
          subscriptionId: teamSubscription.id,
          totalSessions: 0,
          avgSessionDuration: 0,
          totalTryOns: 0,
          totalPurchases: 0,
          conversionRate: 0,
          segment: "New User",
        },
      ];

      await prisma.customer.createMany({
        data: teamCustomers,
        skipDuplicates: true,
      });

      // Create team invitations (pending)
      const teamInvitations = [
        {
          teamId: team.id,
          email: "newmember1@team.com",
          role: "MEMBER",
          token: "invite-token-1",
          invitedBy: teamOwner.id,
          status: "PENDING",
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
        {
          teamId: team.id,
          email: "newmember2@team.com",
          role: "VIEWER",
          token: "invite-token-2",
          invitedBy: teamUserList[1].id, // Maria Garcia
          status: "PENDING",
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
      ];

      await prisma.teamInvitation.createMany({
        data: teamInvitations,
        skipDuplicates: true,
      });

      console.log("✅ Team-based subscription system seeded successfully!");
      console.log(`   - Team: ${team.name} (${team.slug})`);
      console.log(`   - Owner: ${teamOwner.name} (${teamOwner.email})`);
      console.log(`   - Members: ${teamMembers.length} users`);
      console.log(`   - Subscription: ${premiumPlan.name}`);
      console.log(`   - Brand: ${teamBrand.name}`);
      console.log(`   - Products: ${teamProducts.length} items`);
      console.log(`   - Customers: ${teamCustomers.length} customers`);
      console.log(
        `   - Pending Invitations: ${teamInvitations.length} invitations`,
      );
    } else {
      console.log(
        "⚠️ Premium plan not found. Skipping team subscription creation.",
      );
    }
  } else {
    console.log(
      "⚠️ Team users not created. Skipping team-based subscription seeding.",
    );
  }
}

// Call team-based subscription seeding
await seedTeamBasedSubscription();

// Seed API keys for all subscriptions
async function seedApiKeys() {
  console.log("🔑 Seeding API keys for all subscriptions...");

  // Get all active subscriptions
  const subscriptions = await prisma.subscription.findMany({
    where: {
      status: "ACTIVE",
      endDate: { gt: new Date() },
    },
    include: {
      user: true,
      team: true,
      plan: true,
    },
  });

  console.log(
    `Found ${subscriptions.length} active subscriptions to create API keys for`,
  );

  for (const subscription of subscriptions) {
    // Check if API key already exists
    const existingApiKey = await prisma.apiKey.findFirst({
      where: { subscriptionId: subscription.id },
    });

    if (existingApiKey) {
      console.log(
        `✅ API key already exists for subscription ${subscription.id} (${subscription.user.name})`,
      );
      continue;
    }

    // Generate API key and secret
    const apiKey = `tg_${subscription.id.substring(0, 8)}_${Math.random().toString(36).substring(2, 15)}`;
    const secretKey = `tg_secret_${subscription.id.substring(0, 8)}_${Math.random().toString(36).substring(2, 15)}`;

    try {
      await prisma.apiKey.create({
        data: {
          subscriptionId: subscription.id,
          key: apiKey,
          secret: secretKey,
        },
      });

      const ownerInfo = subscription.team
        ? `Team: ${subscription.team.name}`
        : `User: ${subscription.user.name}`;

      console.log(
        `✅ Created API key for ${ownerInfo} (Plan: ${subscription.plan.name})`,
      );
    } catch (error) {
      console.error(
        `❌ Failed to create API key for subscription ${subscription.id}:`,
        error.message,
      );
    }
  }

  console.log("🔑 API keys seeding completed!");
}

// Function to create specific API key for brand@example.com
async function seedSpecificApiKey() {
  console.log("🔑 Creating specific API key for brand@example.com...");

  // Find the user brand@example.com
  const brandUser = await prisma.user.findFirst({
    where: { email: "brand@example.com" },
  })

  if (!brandUser) {
    console.log("❌ User brand@example.com not found!");
    return;
  }

  // Find the subscription for this user
  const subscription = await prisma.subscription.findFirst({
    where: {
      userId: brandUser.id,
      status: "ACTIVE",
    },
    include: {
      team: true,
      plan: true,
    },
  });

  if (!subscription) {
    console.log("❌ No active subscription found for brand@example.com!");
    return;
  }

  // Check if API key already exists
  const existingApiKey = await prisma.apiKey.findFirst({
    where: { subscriptionId: subscription.id },
  });

  if (existingApiKey) {
    console.log("✅ API key already exists for brand@example.com, updating to specific key...");
    
    // Update existing API key with specific key
    await prisma.apiKey.update({
      where: { id: existingApiKey.id },
      data: {
        key: "tg_8474b346_5yf9a93gdcw",
        secret: "tg_secret_8474b346_5yf9a93gdcw_secret",
      },
    });
    
    console.log("✅ Updated API key for brand@example.com to: tg_8474b346_5yf9a93gdcw");
  } else {
    // Create new API key with specific key
    await prisma.apiKey.create({
      data: {
        subscriptionId: subscription.id,
        key: "tg_8474b346_5yf9a93gdcw",
        secret: "tg_secret_8474b346_5yf9a93gdcw_secret",
      },
    });
    
    console.log("✅ Created specific API key for brand@example.com: tg_8474b346_5yf9a93gdcw");
  }

  const ownerInfo = subscription.team
    ? `Team: ${subscription.team.name}`
    : `User: ${brandUser.name}`;

  console.log(
    `✅ Specific API key created for ${ownerInfo} (Plan: ${subscription.plan.name})`,
  );
}

// Call API keys seeding
await seedApiKeys();

// Create specific API key for brand@example.com
await seedSpecificApiKey();

console.log("🎉 All seeding completed successfully!");
