'use client';

import React from 'react';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';
import { Button } from '@/components/ui/button';

export type PostsHeaderProps = {
  onCreateClick: () => void;
};

export function PostsHeader({ onCreateClick }: PostsHeaderProps) {
  return (
    <div className="flex flex-column sm:flex-row sm:items-center justify-between gap-3 mb-4">
      {/* <span className="p-input-icon-left w-full sm:w-50 md:w-60">
        <i className="pi pi-search" />
        <InputText placeholder="Search posts" className="w-full" />
      </span> */}
      <IconField iconPosition="left">
          <InputIcon className="pi pi-search"> </InputIcon>
          <InputText placeholder="Search posts" />
      </IconField>
      <Button
        type="button"
        label="Create post"
        icon="pi pi-plus"
        onClick={onCreateClick}
        className="align-self-stretch sm:align-self-auto btn-primary"
      />
    </div>
  );
}
