import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';

dotenv.config();

const resetDatabase = async () => {
  try {
    await connectDB();
    
    console.log('Dropping collections...');
    
    // Drop all collections
    const collections = await mongoose.connection.db.collections();
    for (let collection of collections) {
      await collection.drop();
      console.log(`Dropped: ${collection.collectionName}`);
    }
    
    console.log('✓ Database reset successfully');
    console.log('Run: npm run seed to add fresh data');
    
    process.exit(0);
  } catch (error) {
    console.error('Error resetting database:', error);
    process.exit(1);
  }
};

resetDatabase();
