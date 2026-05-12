import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Grillaire - Grill & FastFood Restaurant HTML5 Template',
  description: '',
  keywords: '',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="shortcut icon" href="/images/favicon.ico" type="image/x-icon" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
        {/* jQuery */}
        <Script
          src="https://ajax.googleapis.com/ajax/libs/jquery/1.10.2/jquery.min.js"
          strategy="beforeInteractive"
        />
        {/* Waypoints */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/waypoints/2.0.3/waypoints.min.js"
          strategy="beforeInteractive"
        />
        {/* Counterup */}
        <Script src="/js/jquery.counterup.min.js" strategy="beforeInteractive" />
        {/* Owl Carousel */}
        <Script src="/js/owl.carousel.min.js" strategy="beforeInteractive" />
        {/* Magnific Popup */}
        <Script src="/js/jquery.magnific-popup.min.js" strategy="beforeInteractive" />
        {/* jQuery UI */}
        <Script src="/js/jquery-ui.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
