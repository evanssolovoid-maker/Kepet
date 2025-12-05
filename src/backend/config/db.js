import mongoose from 'mongoose';

mongoose.set('strictQuery', true);

let isConnected = false;

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn('⚠️  MONGODB_URI is not defined in .env file');
    console.warn('   Form submissions will not be saved to database');
    console.warn('   To enable MongoDB, add MONGODB_URI to your .env file');
    return false;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000, // Increased timeout
    });

    isConnected = true;
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (error) {
    isConnected = false;
    console.error('❌ MongoDB connection error:', error.message);
    
    // Provide helpful error messages
    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.error('');
      console.error('🔧 To fix this issue:');
      console.error('   1. Go to MongoDB Atlas: https://cloud.mongodb.com/');
      console.error('   2. Navigate to: Network Access → IP Access List');
      console.error('   3. Click "Add IP Address"');
      console.error('   4. Click "Allow Access from Anywhere" (0.0.0.0/0) for development');
      console.error('      OR add your current IP address');
      console.error('   5. Wait 1-2 minutes for changes to take effect');
      console.error('');
      console.error('   For production, only whitelist specific IPs for security.');
    } else if (error.message.includes('authentication')) {
      console.error('');
      console.error('🔧 Authentication failed. Please check:');
      console.error('   - Your MongoDB username and password in MONGODB_URI');
      console.error('   - Database user has proper permissions');
    }
    
    console.warn('');
    console.warn('⚠️  Server will continue without MongoDB');
    console.warn('   Form submissions will work but won\'t be saved to database');
    console.warn('   Email notifications will still work if configured');
    console.warn('');
    
    return false;
  }
};

export const getConnectionStatus = () => isConnected;
export default connectDB;

