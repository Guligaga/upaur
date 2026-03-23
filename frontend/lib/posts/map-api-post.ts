import type { PostItem } from '@/components/posts/types';

export type ApiPostWithUser = {
  id: string;
  title: string;
  content: string | null;
  createdAt: string;
  userId: string;
  user: { name: string | null; email: string };
};

function initialsFromUser(user: { name: string | null; email: string }): string {
  const name = user.name?.trim();
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (
        parts[0]![0]! + parts[parts.length - 1]![0]!
      ).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  const local = user.email.split('@')[0] ?? user.email;
  return local.slice(0, 2).toUpperCase();
}

export function mapApiPostToPostItem(row: ApiPostWithUser): PostItem {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    authorInitials: initialsFromUser(row.user),
    createdAt:
      typeof row.createdAt === 'string'
        ? row.createdAt
        : new Date(row.createdAt).toISOString(),
  };
}
