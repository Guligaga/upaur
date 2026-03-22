'use client';

import { PrimeReactProvider } from 'primereact/api';

export const PrimeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <PrimeReactProvider>{children}</PrimeReactProvider>;
};
