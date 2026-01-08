`import cloudinary from 'cloudinary'
import { CLOUDINARY_CLOUD_API_KEY, CLOUDINARY_CLOUD_API_SECRET, CLOUDINARY_CLOUD_NAME } from './config.js';

cloudinary.v2.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    cloud_api_key: CLOUDINARY_CLOUD_API_KEY, 
    cloud_api_secret: CLOUDINARY_CLOUD_API_SECRET
});


export default cloudinary.v2;
`