'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('grillaire-preloader-shown') === 'true') {
      return;
    }

    setShouldShow(true);
    sessionStorage.setItem('grillaire-preloader-shown', 'true');

    const hidePreloader = () => setShouldShow(false);

    if (document.readyState === 'complete') {
      const timeoutId = window.setTimeout(hidePreloader, 500);

      return () => window.clearTimeout(timeoutId);
    }

    window.addEventListener('load', hidePreloader);

    return () => window.removeEventListener('load', hidePreloader);
  }, []);

  if (!shouldShow) {
    return null;
  }

  return (
    <div id="preload">
      <img src="/images/preload.png" alt="" />
    </div>
  );
}
