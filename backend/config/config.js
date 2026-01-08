import dotenv from 'dotenv';

dotenv.config();

export const port = process.env.PORT;
export const DBURL = process.env.MONGODB_URL;
export const JWT_SECRET = process.env.JWT_SECRET;
export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_CLOUD_API_KEY = process.env.CLOUDINARY_CLOUD_API_KEY;
export const CLOUDINARY_CLOUD_API_SECRET = process.env.CLOUDINARY_CLOUD_API_SECRET;