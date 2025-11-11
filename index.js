import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './modules/express.js';
import databaseConnection from './src/database/connection.js';

dotenv.config();

databaseConnection().catch(console.dir);