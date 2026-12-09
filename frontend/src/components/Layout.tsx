import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { InternshipPopup } from './InternshipPopup';
import { Cursor } from './ui/Cursor';
import { Preloader } from './ui/Preloader';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
<<<<<<< HEAD
    <div className="theme-light flex min-h-screen flex-col overflow-x-hidden">
      <Preloader />
      <Cursor />
      <InternshipPopup />
      <div className="grain" aria-hidden />
=======
    <div className="flex flex-col min-h-screen overflow-x-hidden transform-gpu">
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
      <Navigation />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
