import { Request, Response } from 'express';
import * as service from './posts.service';

export const getPosts = async (req: Request, res: Response) => {
  console.log('getPosts CONTROLLER');
  const data = await service.getPosts();
  res.status(200).json(data);
};

export const createPost = async (req: Request, res: Response) => {
  const data = await service.createPost(req.body);
  res.status(201).json(data);
};

export const updatePost = async (req: Request, res: Response) => {
  const data = await service.updatePost(req.params.id as string, req.body);
  res.status(200).json(data);
};

export const deletePost = async (req: Request, res: Response) => {
  const data = await service.deletePost(req.params.id as string);
  res.status(200).json(data);
};