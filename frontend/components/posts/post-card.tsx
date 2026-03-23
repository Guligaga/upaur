'use client';

import React, { useRef } from 'react';
import { Card } from 'primereact/card';
import { Avatar } from 'primereact/avatar';
import { Menu } from 'primereact/menu';
import type { MenuItem } from 'primereact/menuitem';
import { Button } from '@/components/ui/button';
import type { PostItem } from './types';

function formatCreatedRelative(isoOrDate: string | Date): string {
  const date = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  const diffMs = Date.now() - date.getTime();
  const sec = Math.floor(diffMs / 1000);
  if (sec < 60) return `${Math.max(0, sec)} second${sec === 1 ? '' : 's'} ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} minute${min === 1 ? '' : 's'} ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? '' : 's'} ago`;
  const day = Math.floor(hr / 24);
  return `${day} day${day === 1 ? '' : 's'} ago`;
}

export type PostCardProps = {
  post: PostItem;
  onEdit?: (post: PostItem) => void;
  onDelete?: (post: PostItem) => void;
};

export function PostCard({ post, onEdit, onDelete }: PostCardProps) {
  const menuRef = useRef<Menu>(null);
  const menuId = `post-card-menu-${post.id}`;

  const items: MenuItem[] = [
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      command: () => onEdit?.(post),
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      command: () => onDelete?.(post),
    },
  ];

  const header = (
    <div className="flex items-center justify-between gap-2 px-4 py-3">
      <Avatar label={post.authorInitials} shape="circle" size="large" />
      <div className="flex items-center shrink-0">
        <Menu
          id={menuId}
          model={items}
          popup
          ref={menuRef}
          popupAlignment="right"
        />
        <Button
          type="button"
          icon="pi pi-ellipsis-v"
          rounded
          text
          severity="secondary"
          aria-label="Post actions"
          aria-haspopup
          aria-controls={menuId}
          className="!p-1 !size-8"
          onClick={(e) => menuRef.current?.toggle(e)}
        />
      </div>
    </div>
  );

  const footer = (
    <div className="flex items-center justify-between gap-2 flex-wrap pt-2 mt-auto">
      <div className="flex items-center gap-4">
        <Button
          type="button"
          icon="pi pi-heart"
          text
          raised
          rounded
          severity="danger"
          tabIndex={-1}
          className="!p-1 !size-8"
          aria-hidden
        />
        <Button
          type="button"
          icon="pi pi-comment"
          text
          raised
          rounded
          tabIndex={-1}
          className="!p-1 !size-8"
          aria-hidden
        />
      </div>
      <span className="text-sm text-slate-400 white-space-nowrap">
        Created {formatCreatedRelative(post.createdAt)}
      </span>
    </div>
  );

  return (
    <Card
      className="h-80 flex flex-col shadow-xl border border-slate-200 !p-0"
      header={header}
      footer={footer}
      pt={{
        body: { className: 'h-full flex flex-col !p-4' },
        content: { className: 'h-full flex flex-col !p-0' },
        footer: { className: 'mt-auto' },
      }}
    >
      <div className="h-full">
        <h3 className="mt-0 mb-2 text-xl font-semibold">{post.title}</h3>
        <p className="m-0 line-clamp-5">
          {post.content ?? ''}
        </p>
      </div>
    </Card>
  );
}
