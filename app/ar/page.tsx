'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';

// Extend the HTMLElement interface for model-viewer custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          ar?: boolean | string;
          'ar-modes'?: string;
          'camera-controls'?: boolean | string;
          'auto-rotate'?: boolean | string;
          'shadow-intensity'?: string;
          loading?: string;
          style?: React.CSSProperties;
          alt?: string;
          poster?: string;
        },
        HTMLElement
      >;
    }
  }
}

// Inner component that safely reads search params via the Next.js hook
function ARViewer() {
  const searchParams = useSearchParams();
  // useSearchParams already returns decoded values — no extra decodeURIComponent needed
  const modelUrl = searchParams.get('model');
  const dishName = searchParams.get('name') ?? 'AR Menu';

  const viewerRef = useRef<HTMLElement>(null);
  const [arSupported, setArSupported] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  // Load model-viewer script

  useEffect(() => {
    if (document.getElementById('model-viewer-script')) {
      setScriptLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'model-viewer-script';
    script.type = 'module';
    script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
    script.onload = () => setScriptLoaded(true);
    document.head.appendChild(script);
  }, []);

  // Set model src once both script and URL are ready
  useEffect(() => {
    if (!scriptLoaded || !modelUrl || !viewerRef.current) return;
    viewerRef.current.setAttribute('src', modelUrl);
  }, [scriptLoaded, modelUrl]);

  // Native DOM event listeners for model-viewer — React synthetic events don't
  // work on Web Components, so we must use addEventListener directly.
  useEffect(() => {
    if (!scriptLoaded || !viewerRef.current) return;
    const el = viewerRef.current;

    const onLoad  = () => setLoading(false);
    const onError = () => setLoading(false);

    el.addEventListener('load',  onLoad);
    el.addEventListener('error', onError);

    // Hard fallback: hide spinner after 15 s regardless of events
    const fallback = setTimeout(() => setLoading(false), 15000);

    // AR support detection (model-viewer sets canActivateAR after upgrade)
    const checkAr = () => {
      const mv = el as any;
      setArSupported(typeof mv.canActivateAR !== 'undefined' ? !!mv.canActivateAR : true);
    };
    const arTimer = setTimeout(checkAr, 2000);

    return () => {
      el.removeEventListener('load',  onLoad);
      el.removeEventListener('error', onError);
      clearTimeout(fallback);
      clearTimeout(arTimer);
    };
  }, [scriptLoaded]);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body {
          background: #000;
          color: #fff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          height: 100%;
          overflow: hidden;
        }

        .ar-page {
          position: relative;
          width: 100vw;
          height: 100dvh;
          background: #000;
          display: flex;
          flex-direction: column;
        }

        /* Top bar */
        .ar-topbar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%);
        }

        .ar-back-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #fff;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 999px;
          padding: 8px 16px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: background 0.2s;
        }

        .ar-back-btn:hover {
          background: rgba(255,255,255,0.22);
        }

        .ar-title {
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #fff;
          text-shadow: 0 1px 4px rgba(0,0,0,0.7);
          max-width: 180px;
          text-align: center;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ar-badge {
          background: linear-gradient(135deg, #e07b39, #c9522a);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: 999px;
          padding: 5px 12px;
        }

        /* Model viewer */
        model-viewer {
          width: 100%;
          height: 100dvh;
          background: radial-gradient(ellipse at center, #1a1a1a 0%, #000 100%);
          --poster-color: transparent;
        }

        /* Loading spinner overlay */
        .ar-loading {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #000;
          gap: 20px;
          pointer-events: none;
        }

        .ar-loading.hidden {
          opacity: 0;
          transition: opacity 0.4s;
          pointer-events: none;
        }

        .ar-spinner {
          width: 52px;
          height: 52px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: #e07b39;
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .ar-loading-text {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
          letter-spacing: 0.05em;
        }

        /* Bottom AR button */
        .ar-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 20px 24px calc(env(safe-area-inset-bottom, 0px) + 24px);
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
        }

        .ar-view-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 340px;
          padding: 16px 28px;
          background: linear-gradient(135deg, #e07b39 0%, #c9522a 100%);
          color: #fff;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.03em;
          border: none;
          border-radius: 16px;
          cursor: pointer;
          box-shadow: 0 8px 32px rgba(224, 123, 57, 0.45);
          transition: transform 0.15s, box-shadow 0.15s;
          text-transform: uppercase;
        }

        .ar-view-btn:active {
          transform: scale(0.97);
          box-shadow: 0 4px 16px rgba(224, 123, 57, 0.35);
        }

        .ar-view-btn svg {
          flex-shrink: 0;
        }

        .ar-not-supported {
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          text-align: center;
          padding: 12px 16px;
          background: rgba(255,255,255,0.06);
          border-radius: 10px;
          max-width: 300px;
          line-height: 1.5;
        }

        .ar-hint {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          text-align: center;
        }

        /* No model state */
        .ar-no-model {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          color: rgba(255,255,255,0.5);
          font-size: 16px;
          text-align: center;
          padding: 40px;
        }

        .ar-no-model svg {
          opacity: 0.3;
        }
      `}</style>

      <div className="ar-page">
        {/* Top navigation bar */}
        <div className="ar-topbar">
          <button className="ar-back-btn" onClick={() => window.history.back()}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </button>
          <span className="ar-title">{dishName}</span>
          <span className="ar-badge">3D / AR</span>
        </div>

        {/* Model viewer or no-model fallback */}
        {modelUrl ? (
          <>
            {/* @ts-ignore — model-viewer is a custom element */}
            <model-viewer
              ref={viewerRef}
              id="dish-viewer"
              ar
              ar-modes="webxr scene-viewer quick-look"
              camera-controls
              auto-rotate
              shadow-intensity="1"
              loading="eager"
              alt={dishName}
            >
              {/* AR button slot — used by model-viewer internally for native AR */}
              <button
                slot="ar-button"
                style={{ display: 'none' }}
                id="mv-ar-slot-btn"
              >
                View on your table
              </button>
            </model-viewer>

            {/* Loading overlay */}
            <div className={`ar-loading${loading ? '' : ' hidden'}`} aria-live="polite">
              <div className="ar-spinner" />
              <p className="ar-loading-text">Loading 3D model…</p>
            </div>

            {/* Bottom action */}
            <div className="ar-bottom">
              {arSupported === false ? (
                <p className="ar-not-supported">
                  3D view only — AR not supported on this device
                </p>
              ) : (
                <>
                  <button
                    className="ar-view-btn"
                    id="ar-launch-btn"
                    onClick={() => {
                      const btn = document.getElementById('mv-ar-slot-btn');
                      btn?.click();
                    }}
                    aria-label="View dish on your table in augmented reality"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                    View on your table
                  </button>
                  <p className="ar-hint">iPhone (Safari) · Android (Chrome)</p>
                </>
              )}
            </div>
          </>
        ) : (
          <div className="ar-no-model">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            <p>No model URL provided.<br />Scan the QR code from the menu.</p>
          </div>
        )}
      </div>
    </>
  );
}

// Suspense boundary required by Next.js App Router when using useSearchParams()
export default function ARPage() {
  return (
    <Suspense>
      <ARViewer />
    </Suspense>
  );
}
