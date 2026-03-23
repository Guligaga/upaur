'use client';

import React, { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Message } from 'primereact/message';
import { PostsHeader } from '@/components/posts/posts-header';
import { PostCard } from '@/components/posts/post-card';
import { PostModal } from '@/components/posts/post-modal';
import type { PostItem } from '@/components/posts/types';
import {
  createPostAction,
  deletePostAction,
  updatePostAction,
} from './actions';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { AlterModal } from '@/components/posts/alter-modal';

export type PostsClientProps = {
  posts: PostItem[];
  loadError: string | null;
};

export function PostsClient({ posts, loadError }: PostsClientProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [actionError, setActionError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'update'>('create');
  const [editingPost, setEditingPost] = useState<PostItem | null>(null);
  const [modalKey, setModalKey] = useState(0);

  const modalInitial = useMemo(() => {
    if (modalMode === 'update' && editingPost) {
      return {
        title: editingPost.title,
        content: editingPost.content ?? '',
      };
    }
    return { title: '', content: '' };
  }, [modalMode, editingPost]);

  const refresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  const openCreate = () => {
    setActionError(null);
    setModalMode('create');
    setEditingPost(null);
    setModalKey((k) => k + 1);
    setModalOpen(true);
  };

  const openEdit = (post: PostItem) => {
    setActionError(null);
    setModalMode('update');
    setEditingPost(post);
    setModalKey((k) => k + 1);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingPost(null);
  };

  const handleSave = async ({
    title,
    content,
  }: {
    title: string;
    content: string;
  }) => {
    if (!title) return;
    setActionError(null);
    try {
      if (modalMode === 'create') {
        await createPostAction({ title, content });
      } else if (editingPost) {
        await updatePostAction(editingPost.id, { title, content });
      }
      closeModal();
      refresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Something went wrong');
    }
  };

  const handleDelete = async (post: PostItem) => {
    setActionError(null);
    try {
      await deletePostAction(post.id);
      refresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Something went wrong');
    }
  };

  const [visible, setVisible] = useState(false);

  return (
    <div className="p-4 md:p-5 max-w-screen-xl mx-auto">
      {(loadError || actionError) && (
        <Message
          severity="error"
          text={actionError ?? loadError ?? ''}
          className="mb-3 w-full"
        />
      )}

      <PostsHeader onCreateClick={openCreate} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 py-8">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {pending && (
        <span className="sr-only" aria-live="polite">
          Refreshing posts
        </span>
      )}

      {/* <AlterModal
        visible={modalOpen}
        mode={modalMode}
        initialTitle={''}
        initialContent={''}
        onHide={closeModal}
        onSave={handleSave}
      /> */}

      <PostModal
        key={modalKey}
        visible={modalOpen}
        mode={modalMode}
        initialTitle={modalInitial.title}
        initialContent={modalInitial.content}
        onHide={closeModal}
        onSave={(data) => void handleSave(data)}
      />
    </div>
  );
}
