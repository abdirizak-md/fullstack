import express from 'express'
import { createPost } from '../controller/postController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const postRouter = express.Router();

postRouter.post('/create-post', authenticate, createPost);


export default postRouter