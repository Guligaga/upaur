import { mapApiPostToPostItem, type ApiPostWithUser } from './map-api-post';
import type { PostItem } from '@/components/posts/types';

function getApiBaseUrl(): string {
  return process.env.API_URL ?? 'http://127.0.0.1:4000';
}

export async function fetchPosts(): Promise<PostItem[]> {
  const res = await fetch(`${getApiBaseUrl()}/posts`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`);
  }
  const data = (await res.json()) as ApiPostWithUser[];
  return data.map(mapApiPostToPostItem);
}
