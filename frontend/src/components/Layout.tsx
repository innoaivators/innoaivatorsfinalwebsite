import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { InternshipPopup } from './InternshipPopup';
import { Cursor } from './ui/Cursor';
import { Preloader } from './ui/Preloader';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-light flex min-h-screen flex-col overflow-x-hidden">
      <Preloader />
      <Cursor />
      <InternshipPopup />
      <div className="grain" aria-hidden />
      <Navigation />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
