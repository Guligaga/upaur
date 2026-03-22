import { Router } from 'express';
import postsRoutes from './domains/posts/posts.routes';

const router = Router();

router.use('/posts', postsRoutes);

export default router;