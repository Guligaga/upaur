import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';

import { Button } from '../ui/button';
import { PostModalMode } from './post-modal';


export type PostModalProps = {
  visible: boolean;
  mode: PostModalMode;
  initialTitle: string;
  initialContent: string;
  onHide: () => void;
  onSave: (data: { title: string; content: string }) => void;
};

export const AlterModal = ({
  visible,
  mode,
  initialTitle,
  initialContent,
  onHide,
  onSave,
}: PostModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const header = mode === 'create' ? 'Create post' : 'Edit post';

  const footer = (
    <div className="flex justify-end gap-2">
      <Button
        type="button"
        label="Cancel"
        severity="secondary"
        outlined
        onClick={onHide}
      />
      <Button
        type="button"
        label="Save"
        icon="pi pi-check"
        onClick={() => onSave({ title: title.trim(), content: content.trim() })}
      />
    </div>
  );
  return (
    <Dialog
      header={header}
      visible={visible}
      style={{ width: '50vw' }}
      onHide={() => {
        if (!visible) return;
        onHide();
      }}
      footer={footer}
      draggable={false}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="post-title" className="font-medium">
            Title
          </label>
          <InputText
            id="post-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full"
            autoFocus
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="post-content-text" className="font-medium">
            Content
          </label>
          <InputTextarea
            id="post-content-text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full"
            autoResize
          />          
        </div>
      </div>
    </Dialog>
  );
};
