import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './Routes/userRoutes.js';
import { cloudinaryConfig } from './utils/Cloudinary.js';
import dotenv from 'dotenv';

dotenv.config();

cloudinaryConfig();

mongoose.connect(process.env.MONGODB_URI);

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});