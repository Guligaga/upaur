/** Serializable for server → client props; `createdAt` is an ISO string. */
export type PostItem = {
  id: string;
  title: string;
  content: string | null;
  authorInitials: string;
  createdAt: string;
};
