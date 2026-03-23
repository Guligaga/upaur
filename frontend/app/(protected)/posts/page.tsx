import { fetchPosts } from '@/lib/posts/fetch-posts';
import { PostsClient } from './posts-client';

export default async function PostsPage() {
  let loadError: string | null = null;
  let posts: Awaited<ReturnType<typeof fetchPosts>> = [];

  try {
    posts = await fetchPosts();
  } catch {
    loadError =
      'Could not load posts. Check that the API is running and API_URL is correct (default http://127.0.0.1:4000).';
  }

  return <PostsClient posts={posts} loadError={loadError} />;
}
