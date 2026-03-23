'use client';

import { Button as PrimeButton, type ButtonProps } from 'primereact/button';

export function Button(props: ButtonProps) {
  return <PrimeButton {...props} />;
}

export type { ButtonProps };
