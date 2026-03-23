'use client';

import React from 'react';
import { Menubar } from 'primereact/menubar';
import { InputText } from 'primereact/inputtext';
import { MenuItem } from 'primereact/menuitem';
import { Badge } from 'primereact/badge';
import { Avatar } from 'primereact/avatar';
import { AppLogo } from '../ui/app-logo';
import { HiOutlineHome, HiOutlineNewspaper, HiOutlineMagnifyingGlass, HiOutlineStar, HiOutlineEnvelope, HiOutlineBolt, HiOutlineServer, HiOutlinePencil, HiOutlineSwatch } from 'react-icons/hi2';
import Link from 'next/link';

export const Header: React.FC = () => {
  const itemRenderer = (item: any) => {
    return (
      <Link href={item.href || ''} className="flex items-center p-menuitem-link">
        <span>{item.icon}</span>
        <span className="mx-2">{item.label}</span>
        {item.badge && <Badge className="ml-auto !bg-primary" value={item.badge} />}
        {item.shortcut && (
          <span className="ml-auto border-1 surface-border border-round surface-100 text-xs p-1">
            {item.shortcut}
          </span>
        )}
      </Link>
    );
  };

  const items: MenuItem[] = [
    {
      label: 'Home',
      icon: <HiOutlineHome />,
      href: '/',
      template: itemRenderer,
    },
    {
      label: 'Features',
      icon: <HiOutlineStar />,
      template: itemRenderer,
    },
    {
      label: 'Projects',
      icon: <HiOutlineMagnifyingGlass />,
      template: itemRenderer,
      items: [
        {
          label: 'Core',
          icon: <HiOutlineBolt />,
          shortcut: '⌘+S',
          template: itemRenderer,
        },
        {
          label: 'Blocks',
          icon: <HiOutlineServer />,
          shortcut: '⌘+B',
          template: itemRenderer,
        },
        {
          label: 'UI Kit',
          icon: <HiOutlinePencil />,
          shortcut: '⌘+U',
          template: itemRenderer,
        },
        {
          separator: true,
        },
        {
          label: 'Templates',
          icon: <HiOutlineSwatch />,
          items: [
            {
              label: 'Apollo',
              icon: <HiOutlineSwatch />,
              badge: 2,
              template: itemRenderer,
            },
            {
              label: 'Ultima',
              icon: <HiOutlineSwatch />,
              badge: 3,
              template: itemRenderer,
            },
          ],
        },
      ],
    },
    {
      label: 'Contact',
      icon: <HiOutlineEnvelope />,
      badge: 3,
      template: itemRenderer,
    },
    {
      label: 'Posts',
      icon: <HiOutlineNewspaper />,
      href: '/posts',
      template: itemRenderer,
    },
  ] as MenuItem[];

  const start = (
    <div className="flex items-center p-2 mr-4 rounded-xl shadow-sm bg-slate-100/50 size-12">
      <AppLogo palette={['#33333320', '#33333350', '#333333']} />
    </div>
  );

  const end = (
    <div className="flex items-center gap-4">
      <InputText
        placeholder="Search"
        type="text"
        className="w-8 sm:w-auto p-2"
      />
      <Avatar
        image="/upaur-logo.png"
        shape="circle"
      />
    </div>
  );

  return (
    <div className="card px-4">
      <Menubar model={items} start={start} end={end} className="!bg-transparent !shadow-none !border-none" />
    </div>
  );
};
