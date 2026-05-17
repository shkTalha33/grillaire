import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'View in AR — Grillaire',
  description: 'View this dish in Augmented Reality — place it on your real table.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
  } as any,
};

/**
 * Dedicated layout for the /ar route.
 * Intentionally bare — no global jQuery/plugin scripts — because this page
 * is a standalone mobile AR viewer that manages its own scripts.
 * The root RootLayout wraps this, so <html>/<body> are inherited.
 */
export default function ARLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
