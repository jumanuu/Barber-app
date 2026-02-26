import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const testAuth = async () => {
  await connectDB();

  const users = await User.find({});
  console.log('Users in DB:', users.length);
  users.forEach(u => console.log(`- ${u.email} (${u.role})`));

  const admin = await User.findOne({ email: 'admin@barberia.com' });
  if (admin) {
    console.log('\nTesting password for admin...');
    const isMatch = await admin.comparePassword('admin123');
    console.log('Password match:', isMatch);
  } else {
    console.log('\nAdmin user not found!');
  }

  process.exit(0);
};

testAuth();
