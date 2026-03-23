'use server';

import { revalidatePath } from 'next/cache';

function getApiBaseUrl(): string {
  return process.env.API_URL ?? 'http://127.0.0.1:4000';
}

function getPostAuthorUserId(): string {
  const id = process.env.MOCK_USER_ID?.trim();
  if (!id) {
    throw new Error(
      'MOCK_USER_ID is not set. Add a valid User id from your database to the frontend environment (e.g. frontend/.env.local).',
    );
  }
  return id;
}

export async function createPostAction(input: {
  title: string;
  content: string;
}): Promise<void> {
  const res = await fetch(`${getApiBaseUrl()}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: input.title,
      content: input.content || null,
      userId: getPostAuthorUserId(),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Create failed: ${res.status}`);
  }
  revalidatePath('/posts');
}

export async function updatePostAction(
  id: string,
  input: { title: string; content: string },
): Promise<void> {
  const res = await fetch(`${getApiBaseUrl()}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: input.title,
      content: input.content || null,
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Update failed: ${res.status}`);
  }
  revalidatePath('/posts');
}

export async function deletePostAction(id: string): Promise<void> {
  const res = await fetch(`${getApiBaseUrl()}/posts/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Delete failed: ${res.status}`);
  }
  revalidatePath('/posts');
}
