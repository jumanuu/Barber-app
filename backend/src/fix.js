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

const fixPasswords = async () => {
  await connectDB();

  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  console.log('New hash:', hash);

  await User.updateOne(
    { email: 'admin@barberia.com' },
    { password: hash }
  );

  const admin = await User.findOne({ email: 'admin@barberia.com' });
  const isMatch = await admin.comparePassword('admin123');
  console.log('Password match after fix:', isMatch);

  const clientPassword = 'user123';
  const clientHash = await bcrypt.hash(clientPassword, 10);
  await User.updateOne({ email: 'juan@email.com' }, { password: clientHash });

  const workerPassword = 'worker123';
  const workerHash = await bcrypt.hash(workerPassword, 10);
  await User.updateMany(
    { email: { $in: ['carlos@barberia.com', 'pedro@barberia.com', 'luis@barberia.com', 'ana@barberia.com', 'miguel@barberia.com'] } },
    { password: workerHash }
  );

  console.log('\nPasswords fixed!');
  console.log('Admin: admin@barberia.com / admin123');
  console.log('Client: juan@email.com / user123');
  console.log('Worker: carlos@barberia.com / worker123');

  process.exit(0);
};

fixPasswords();
