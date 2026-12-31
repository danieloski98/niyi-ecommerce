import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { prisma } from "../lib/prisma";
import { COLOR_HEX } from "../lib/constants/store";
import { CATALOG_PRODUCTS } from "../lib/data/products";
import { INITIAL_ADDRESSES, INITIAL_USER_PROFILE } from "../lib/data/fixtures";
import { INITIAL_ADMINS, INITIAL_ROLES } from "../lib/data/admin";
import { buildSku } from "../lib/utils/format";

function hashPassword(plain: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(plain, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function seed() {
  console.log("Seeding Atelier Noir database...");

  // 1. Admin Roles
  const roleIdBySeedId = new Map<string, string>();
  for (const role of INITIAL_ROLES) {
    const dbRole = await prisma.adminRole.upsert({
      where: { name: role.name },
      update: {
        description: role.description,
        permissions: role.permissions,
        isSystem: role.isSystem,
      },
      create: {
        name: role.name,
        description: role.description,
        permissions: role.permissions,
        isSystem: role.isSystem,
      },
    });
    roleIdBySeedId.set(role.id, dbRole.id);
  }

  // 2. Admin Users
  const defaultAdminPassword = hashPassword("AtelierAdmin2026!");
  for (const admin of INITIAL_ADMINS) {
    const roleId = roleIdBySeedId.get(admin.roleId);
    if (!roleId) continue;

    await prisma.adminUser.upsert({
      where: { email: admin.email },
      update: {
        name: admin.name,
        roleId,
        status: admin.status,
      },
      create: {
        name: admin.name,
        email: admin.email,
        passwordHash: defaultAdminPassword,
        roleId,
        status: admin.status,
        lastActiveAt: admin.status === "Active" ? new Date() : null,
      },
    });
  }

  // 3. Catalog Products & Variants
  const variantIdByKey = new Map<string, string>();
  for (const product of CATALOG_PRODUCTS) {
    const dbProduct = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        category: product.category,
        basePrice: product.price.toFixed(2),
        description: product.description,
        fabric: product.fabric,
        shippingInfo: product.shipping,
        badge: product.badge,
        swatchColor: COLOR_HEX[product.colors[0]] ?? "#181818",
        isTop: product.isTop,
        images: product.images,
      },
      create: {
        slug: product.slug,
        name: product.name,
        category: product.category,
        basePrice: product.price.toFixed(2),
        description: product.description,
        fabric: product.fabric,
        shippingInfo: product.shipping,
        badge: product.badge,
        swatchColor: COLOR_HEX[product.colors[0]] ?? "#181818",
        isTop: product.isTop,
        isActive: true,
        images: product.images,
      },
    });

    for (const color of product.colors) {
      for (const size of product.sizes) {
        const sku = buildSku(product.id, color, size);
        const stock = product.stockMap[`${color}-${size}`] ?? 0;

        const dbVariant = await prisma.productVariant.upsert({
          where: { sku },
          update: {
            color,
            colorHex: COLOR_HEX[color] ?? "#181818",
            size,
            stock,
          },
          create: {
            productId: dbProduct.id,
            sku,
            color,
            colorHex: COLOR_HEX[color] ?? "#181818",
            size,
            stock,
          },
        });

        variantIdByKey.set(`${product.slug}-${color}-${size}`, dbVariant.id);
      }
    }
  }

  // 4. Promo Code
  await prisma.promoCode.upsert({
    where: { code: "ATELIER10" },
    update: {
      label: "ATELIER10 (−10%)",
      discountPercent: 10,
      isActive: true,
    },
    create: {
      code: "ATELIER10",
      label: "ATELIER10 (−10%)",
      discountPercent: 10,
      isActive: true,
    },
  });

  // 5. Starter Customer & Addresses
  const customer = await prisma.customer.upsert({
    where: { email: INITIAL_USER_PROFILE.email },
    update: {
      firstName: INITIAL_USER_PROFILE.firstName,
      lastName: INITIAL_USER_PROFILE.lastName,
      phone: INITIAL_USER_PROFILE.phone,
    },
    create: {
      firstName: INITIAL_USER_PROFILE.firstName,
      lastName: INITIAL_USER_PROFILE.lastName,
      email: INITIAL_USER_PROFILE.email,
      passwordHash: hashPassword("AtelierClient2026!"),
      phone: INITIAL_USER_PROFILE.phone,
      status: "Active",
    },
  });

  const existingAddressCount = await prisma.address.count({
    where: { customerId: customer.id },
  });

  if (existingAddressCount === 0) {
    await prisma.address.createMany({
      data: INITIAL_ADDRESSES.map((addr) => ({
        customerId: customer.id,
        fullName: addr.fullName,
        phone: addr.phone,
        street: addr.street,
        apt: addr.apt || null,
        city: addr.city,
        state: addr.state || null,
        postalCode: addr.postalCode || null,
        country: addr.country,
        isDefault: addr.isDefault,
      })),
    });
  }

  // 6. Sample Order
  const existingOrder = await prisma.order.findUnique({
    where: { orderNumber: "ORD-2026-4709" },
  });

  if (!existingOrder) {
    const turtleneckVariantId =
      variantIdByKey.get("merino-wool-turtleneck-Oat-M") ?? null;
    const teeVariantId =
      variantIdByKey.get("heavyweight-cotton-tee-Obsidian-M") ?? null;

    await prisma.order.create({
      data: {
        orderNumber: "ORD-2026-4709",
        customerId: customer.id,
        status: "Delivered",
        trackingNumber: "AN-DHL-881094",
        subtotal: "339.00",
        discount: "0.00",
        shippingFee: "0.00",
        tax: "17.00",
        total: "356.00",
        shippingSnapshot: {
          fullName: INITIAL_ADDRESSES[0].fullName,
          phone: INITIAL_ADDRESSES[0].phone,
          street: INITIAL_ADDRESSES[0].street,
          apt: INITIAL_ADDRESSES[0].apt || null,
          city: INITIAL_ADDRESSES[0].city,
          state: INITIAL_ADDRESSES[0].state || null,
          postalCode: INITIAL_ADDRESSES[0].postalCode || null,
          country: INITIAL_ADDRESSES[0].country,
        },
        items: {
          create: [
            {
              variantId: turtleneckVariantId,
              productName: "Merino Wool Turtleneck",
              color: "Oat",
              size: "M",
              unitPrice: "165.00",
              quantity: 1,
              imageUrl: CATALOG_PRODUCTS[1].images[0],
            },
            {
              variantId: teeVariantId,
              productName: "Heavyweight Cotton Tee",
              color: "Obsidian",
              size: "M",
              unitPrice: "58.00",
              quantity: 3,
              imageUrl: CATALOG_PRODUCTS[4].images[0],
            },
          ],
        },
      },
    });
  }

  console.log("Seed completed successfully.");
}

try {
  await seed();
} finally {
  await prisma.$disconnect();
}
