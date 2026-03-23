import { prisma } from '@/prisma';
import { PostCreateInput, PostUpdateInput } from '@prisma-client/models';

export const getPosts = async () => {
  return prisma.post.findMany({
    include: {
      user: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const createPost = async (post: PostCreateInput) => {
  const newPost = await prisma.post.create({ data: post });
  return newPost;
};

export const updatePost = async (id: string, post: PostUpdateInput) => {
  const updatedPost = await prisma.post.update({ where: { id }, data: post });
  return updatedPost;
};

export const deletePost = async (id: string) => {
  const deletedPost = await prisma.post.delete({ where: { id } });
  return deletedPost;
};