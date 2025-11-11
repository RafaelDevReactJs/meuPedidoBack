import mongoose from 'mongoose';
// import UserModel from '../models/user.model.js';

async function databaseConnection() {
  const { MONGODB_USER, MONGODB_PASSWORD } = process.env;
  const uri = `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@appmeupedido.pggde03.mongodb.net/appmeupedidodb?appName=appmeupedido`;

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    // const allUsers = await UserModel.find();
    
    // console.log(allUsers);
    // return allUsers;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export default databaseConnection;