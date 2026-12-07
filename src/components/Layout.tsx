import type {ReactNode} from 'react';
import {FloatingWhatsApp} from './FloatingWhatsApp.tsx';
import {Footer} from './Footer.tsx';
import {Header} from './Header.tsx';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({children}: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--brand-green)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A2533]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
