import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { AppProviders } from '@/app/providers';
import '@/shared/styles/global.css';

export const metadata: Metadata = {
  title: 'Portifolio',
  description: 'Base frontend moderna com foco em seguranca, performance e evolucao.',
  referrer: 'strict-origin-when-cross-origin',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
