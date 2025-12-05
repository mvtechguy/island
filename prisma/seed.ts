import { PrismaClient, UserRole, OrderStatus, PaymentMethod, StagingStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌴 Seeding Island Baba database...');

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@islandbaba.mv' },
    update: {},
    create: {
      email: 'admin@islandbaba.mv',
      name: 'Island Baba Admin',
      role: UserRole.SUPER_ADMIN,
      phone: '+960 7777777',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create sample customer
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      name: 'Ahmed Ali',
      role: UserRole.CUSTOMER,
      phone: '+960 9123456',
    },
  });
  console.log('✅ Sample customer created:', customer.email);

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'electronics' },
      update: {},
      create: {
        name: 'Electronics',
        nameDv: 'އިލެކްޓްރޯނިކްސް',
        slug: 'electronics',
        description: 'Electronic devices and gadgets',
        sortOrder: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'fashion' },
      update: {},
      create: {
        name: 'Fashion',
        nameDv: 'ފެޝަން',
        slug: 'fashion',
        description: 'Clothing and accessories',
        sortOrder: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'home-garden' },
      update: {},
      create: {
        name: 'Home & Garden',
        nameDv: 'ގެއާއި ބަގީޗާ',
        slug: 'home-garden',
        description: 'Home decor and garden supplies',
        sortOrder: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'sports' },
      update: {},
      create: {
        name: 'Sports & Outdoors',
        nameDv: 'ކުޅިވަރު',
        slug: 'sports',
        description: 'Sports equipment and outdoor gear',
        sortOrder: 4,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'beauty' },
      update: {},
      create: {
        name: 'Beauty & Health',
        nameDv: 'ރީތިކަމާއި ސިއްހަތު',
        slug: 'beauty',
        description: 'Beauty products and health items',
        sortOrder: 5,
      },
    }),
  ]);
  console.log('✅ Categories created:', categories.length);

  // Create sample products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { slug: 'wireless-bluetooth-earbuds' },
      update: {},
      create: {
        title: 'Wireless Bluetooth Earbuds Pro',
        titleDv: 'ވައިލެސް ބްލޫޓޫތް އިއާބަޑްސް ޕްރޯ',
        description: 'High-quality wireless earbuds with noise cancellation, 24-hour battery life, and premium sound quality.',
        descriptionDv: 'މަތީ ފެންވަރުގެ ވައިލެސް އިއާބަޑްސް، ނޮއިޒް ކެންސެލޭޝަން އާއި 24 ގަޑިއިރުގެ ބެޓެރީ ލައިފް އާއެކު.',
        slug: 'wireless-bluetooth-earbuds',
        sku: 'IB-EAR-001',
        alibabaPrice: 15.00,
        islandBabaPrice: 450.00,
        compareAtPrice: 550.00,
        stock: 50,
        deliveryEstimate: '7-14 days',
        isPublished: true,
        isFeatured: true,
        categoryId: categories[0].id,
        images: {
          create: [
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Earbuds+1', isPrimary: true, sortOrder: 0 },
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Earbuds+2', sortOrder: 1 },
          ],
        },
      },
    }),
    prisma.product.upsert({
      where: { slug: 'smart-watch-fitness' },
      update: {},
      create: {
        title: 'Smart Watch Fitness Tracker',
        titleDv: 'ސްމާޓް ވޮޗް ފިޓްނެސް ޓްރެކާ',
        description: 'Advanced fitness tracker with heart rate monitor, GPS, and water resistance up to 50m.',
        descriptionDv: 'ހާޓް ރޭޓް މޮނިޓާ، ޖީޕީއެސް އަދި 50 މީޓަރާ ހަމައަށް ފެނުން ރައްކާތެރި.',
        slug: 'smart-watch-fitness',
        sku: 'IB-WAT-001',
        alibabaPrice: 25.00,
        islandBabaPrice: 750.00,
        compareAtPrice: 900.00,
        stock: 30,
        deliveryEstimate: '7-14 days',
        isPublished: true,
        isFeatured: true,
        categoryId: categories[0].id,
        images: {
          create: [
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Watch+1', isPrimary: true, sortOrder: 0 },
          ],
        },
      },
    }),
    prisma.product.upsert({
      where: { slug: 'summer-dress-floral' },
      update: {},
      create: {
        title: 'Summer Floral Dress',
        titleDv: 'ހޫނު މޫސުމުގެ މާ ހެދުން',
        description: 'Beautiful floral print summer dress, lightweight and comfortable for tropical weather.',
        descriptionDv: 'ރީތި މާ ޕްރިންޓް ހޫނު މޫސުމުގެ ހެދުން، ލުއި އަދި ހޫނު މޫސުމަށް ފަސޭހަ.',
        slug: 'summer-dress-floral',
        sku: 'IB-DRS-001',
        alibabaPrice: 12.00,
        islandBabaPrice: 350.00,
        stock: 100,
        deliveryEstimate: '10-18 days',
        isPublished: true,
        categoryId: categories[1].id,
        images: {
          create: [
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Dress+1', isPrimary: true, sortOrder: 0 },
          ],
        },
      },
    }),
    prisma.product.upsert({
      where: { slug: 'led-desk-lamp' },
      update: {},
      create: {
        title: 'LED Desk Lamp with USB Charging',
        titleDv: 'އެލްއީޑީ ޑެސްކް ލެމްޕް ޔޫއެސްބީ ޗާޖިންގ އާއެކު',
        description: 'Modern LED desk lamp with adjustable brightness, USB charging port, and touch control.',
        descriptionDv: 'ޒަމާނީ އެލްއީޑީ ޑެސްކް ލެމްޕް، އެޖަސްޓެބަލް ބްރައިޓްނެސް އާއި ޔޫއެސްބީ ޗާޖިންގ ޕޯޓް އާއެކު.',
        slug: 'led-desk-lamp',
        sku: 'IB-LMP-001',
        alibabaPrice: 8.00,
        islandBabaPrice: 280.00,
        stock: 75,
        deliveryEstimate: '7-14 days',
        isPublished: true,
        categoryId: categories[2].id,
        images: {
          create: [
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Lamp+1', isPrimary: true, sortOrder: 0 },
          ],
        },
      },
    }),
    prisma.product.upsert({
      where: { slug: 'yoga-mat-premium' },
      update: {},
      create: {
        title: 'Premium Yoga Mat Non-Slip',
        titleDv: 'ޕްރީމިއަމް ޔޯގާ މެޓް',
        description: 'Extra thick non-slip yoga mat with carrying strap, perfect for home workouts.',
        descriptionDv: 'އެކްސްޓްރާ ބޯ ނޮން-ސްލިޕް ޔޯގާ މެޓް، ގޭގައި ކަސްރަތު ކުރުމަށް ފުރިހަމަ.',
        slug: 'yoga-mat-premium',
        sku: 'IB-YOG-001',
        alibabaPrice: 6.00,
        islandBabaPrice: 220.00,
        stock: 60,
        deliveryEstimate: '10-18 days',
        isPublished: true,
        categoryId: categories[3].id,
        images: {
          create: [
            { url: 'https://via.placeholder.com/600x600/f97316/ffffff?text=Yoga+Mat', isPrimary: true, sortOrder: 0 },
          ],
        },
      },
    }),
  ]);
  console.log('✅ Products created:', products.length);

  // Create delivery zones for Maldives atolls
  const atolls = [
    { atoll: 'Male', deliveryFee: 0, estimatedDays: 1 },
    { atoll: 'Hulhumale', deliveryFee: 25, estimatedDays: 1 },
    { atoll: 'Villimale', deliveryFee: 50, estimatedDays: 1 },
    { atoll: 'Addu City', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Fuvahmulah', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Haa Alifu', deliveryFee: 200, estimatedDays: 4 },
    { atoll: 'Haa Dhaalu', deliveryFee: 200, estimatedDays: 4 },
    { atoll: 'Shaviyani', deliveryFee: 180, estimatedDays: 4 },
    { atoll: 'Noonu', deliveryFee: 180, estimatedDays: 4 },
    { atoll: 'Raa', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Baa', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Lhaviyani', deliveryFee: 120, estimatedDays: 3 },
    { atoll: 'Kaafu', deliveryFee: 80, estimatedDays: 2 },
    { atoll: 'Alifu Alifu', deliveryFee: 100, estimatedDays: 2 },
    { atoll: 'Alifu Dhaalu', deliveryFee: 100, estimatedDays: 2 },
    { atoll: 'Vaavu', deliveryFee: 100, estimatedDays: 2 },
    { atoll: 'Meemu', deliveryFee: 120, estimatedDays: 3 },
    { atoll: 'Faafu', deliveryFee: 120, estimatedDays: 3 },
    { atoll: 'Dhaalu', deliveryFee: 130, estimatedDays: 3 },
    { atoll: 'Thaa', deliveryFee: 140, estimatedDays: 3 },
    { atoll: 'Laamu', deliveryFee: 140, estimatedDays: 3 },
    { atoll: 'Gaafu Alifu', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Gaafu Dhaalu', deliveryFee: 150, estimatedDays: 3 },
    { atoll: 'Gnaviyani', deliveryFee: 150, estimatedDays: 3 },
  ];

  for (const zone of atolls) {
    await prisma.deliveryZone.upsert({
      where: { atoll_island: { atoll: zone.atoll, island: '' } },
      update: { deliveryFee: zone.deliveryFee, estimatedDays: zone.estimatedDays },
      create: {
        atoll: zone.atoll,
        island: '',
        deliveryFee: zone.deliveryFee,
        estimatedDays: zone.estimatedDays,
      },
    });
  }
  console.log('✅ Delivery zones created:', atolls.length);

  // Create default settings
  const settings = [
    { key: 'site_name', value: 'Island Baba', type: 'string', group: 'general' },
    { key: 'site_name_dv', value: 'އައިލެންޑް ބާބާ', type: 'string', group: 'general' },
    { key: 'site_description', value: 'Your trusted shopping destination in Maldives', type: 'string', group: 'general' },
    { key: 'site_description_dv', value: 'ދިވެހިރާއްޖޭގައި އިތުބާރު ހިފޭ ވިޔަފާރި މަންޒިލް', type: 'string', group: 'general' },
    { key: 'currency', value: 'MVR', type: 'string', group: 'general' },
    { key: 'service_fee_percent', value: '5', type: 'number', group: 'pricing' },
    { key: 'min_order_amount', value: '100', type: 'number', group: 'pricing' },
    { key: 'telegram_enabled', value: 'true', type: 'boolean', group: 'notifications' },
    { key: 'telegram_order_notifications', value: 'true', type: 'boolean', group: 'notifications' },
    { key: 'telegram_status_notifications', value: 'true', type: 'boolean', group: 'notifications' },
    { key: 'contact_phone', value: '+960 7777777', type: 'string', group: 'contact' },
    { key: 'contact_email', value: 'support@islandbaba.mv', type: 'string', group: 'contact' },
    { key: 'contact_whatsapp', value: '+960 7777777', type: 'string', group: 'contact' },
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log('✅ Settings created:', settings.length);

  // Create sample banners
  await prisma.banner.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Welcome to Island Baba',
        titleDv: 'އައިލެންޑް ބާބާ އަށް މަރުހަބާ',
        imageUrl: 'https://via.placeholder.com/1200x400/f97316/ffffff?text=Island+Baba+Welcome',
        linkUrl: '/products',
        sortOrder: 1,
      },
      {
        title: 'Free Delivery to Male',
        titleDv: 'މާލެއަށް ހިލޭ ޑެލިވަރީ',
        imageUrl: 'https://via.placeholder.com/1200x400/ea580c/ffffff?text=Free+Delivery',
        linkUrl: '/products',
        sortOrder: 2,
      },
    ],
  });
  console.log('✅ Banners created');

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
