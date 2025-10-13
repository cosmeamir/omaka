import { PrismaClient } from "@prisma/client";
import { fonts, colors } from "../src/lib/data";
import { defaultPricingConfig } from "../src/lib/pricing";

const prisma = new PrismaClient();

async function main() {
  await Promise.all(
    fonts.map((font, index) =>
      prisma.pricingRule.upsert({
        where: { key: `font.${font.id}` },
        update: { value: index < 3 ? 1.15 : 1 },
        create: { key: `font.${font.id}`, value: index < 3 ? 1.15 : 1 },
      }),
    ),
  );

  await Promise.all(
    colors.map((color) =>
      prisma.pricingRule.upsert({
        where: { key: `color.${color.id}` },
        update: { value: 1 },
        create: { key: `color.${color.id}`, value: 1 },
      }),
    ),
  );

  await Promise.all(
    Object.entries(defaultPricingConfig.sizeMultipliers).map(([key, value]) =>
      prisma.pricingRule.upsert({
        where: { key: `size.${key}` },
        update: { value },
        create: { key: `size.${key}`, value },
      }),
    ),
  );

  await prisma.user.upsert({
    where: { email: "admin@omaka.co" },
    update: {},
    create: {
      email: "admin@omaka.co",
      name: "Admin",
      role: "ADMIN",
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
