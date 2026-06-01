import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import ShopSettings from '../models/ShopSettings';
import DeliveryRange from '../models/DeliveryRange';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/garg-project';

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected.');

  console.log('WARNING: This script will UPSERT default admin and settings.');
  console.log('It will not wipe existing data.');

  // 1. Upsert Admin User
  const adminEmail = 'admin@shop.com';
  let admin = await User.findOne({ email: adminEmail });
  
  if (!admin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    admin = await User.create({
      name: 'Super Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      addresses: []
    });
    console.log('Created default admin user: admin@shop.com / admin123');
  } else {
    console.log('Admin user already exists. Skipping.');
  }

  // 2. Upsert Shop Settings
  const settingsCount = await ShopSettings.countDocuments();
  if (settingsCount === 0) {
    await ShopSettings.create({
      shopName: 'Garg Grocery Project',
      shopPhone: '9876543210',
      shopEmail: 'contact@shop.com',
      shopAddress: '123 Main Street',
      shopLatitude: 28.7041,
      shopLongitude: 77.1025,
      maxDeliveryDistance: 8,
      handlingFee: 5,
      freeDeliveryAbove: 500,
      isCODAvailable: true,
      isRazorpayAvailable: false,
      isManualUpiAvailable: false
    });
    console.log('Created default shop settings.');
  } else {
    console.log('Shop settings already exist. Skipping.');
  }

  // 3. Upsert Delivery Ranges
  const rangesCount = await DeliveryRange.countDocuments();
  if (rangesCount === 0) {
    await DeliveryRange.insertMany([
      { minDistanceKm: 0, maxDistanceKm: 2, deliveryCharge: 20, isServiceable: true, isActive: true },
      { minDistanceKm: 2, maxDistanceKm: 5, deliveryCharge: 35, isServiceable: true, isActive: true },
      { minDistanceKm: 5, maxDistanceKm: 8, deliveryCharge: 50, isServiceable: true, isActive: true }
    ]);
    console.log('Created default delivery ranges.');
  } else {
    console.log('Delivery ranges already exist. Skipping.');
  }

  console.log('Seeding completed successfully!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
