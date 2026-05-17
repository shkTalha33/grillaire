"use client";

import { useEffect, useRef, useState } from "react";

const AR_MODEL_URL =
  "https://pub-ab91008239ea499195d90147c51fd292.r2.dev/Test/Meshy_AI_Aromatic_Chicken_Biry_0515134600_texture.glb";

declare global {
  interface Window {
    QRCode: new (
      el: HTMLElement,
      opts: {
        text: string;
        width: number;
        height: number;
        colorDark: string;
        colorLight: string;
        correctLevel: number;
      },
    ) => void;
  }
}

type QRCodeButtonProps = {
  dishSlug: string;
};

// QR panel size in px — canvas will be rendered at this size exactly
const QR_SIZE = 220;

export default function QRCodeButton({ dishSlug }: QRCodeButtonProps) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);
  const generatedRef = useRef(false);

  // Load QRCode.js once
  useEffect(() => {
    const existing = document.getElementById("qrcode-js-cdn");
    if (existing) {
      // Script tag already added — wait for it or mark ready if already loaded
      if (window.QRCode) {
        setReady(true);
      } else {
        existing.addEventListener("load", () => setReady(true));
      }
      return;
    }
    const s = document.createElement("script");
    s.id = "qrcode-js-cdn";
    s.src =
      "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    s.onload = () => setReady(true);
    document.head.appendChild(s);
  }, []);

  // Generate QR when panel opens and library is ready
  useEffect(() => {
    if (!open || !ready || !qrRef.current || generatedRef.current) return;

    // Clear any previous render attempt
    qrRef.current.innerHTML = "";

    const arUrl = `https://essay-ploy-wobbly.ngrok-free.dev/ar?model=https://pub-ab91008239ea499195d90147c51fd292.r2.dev/Test/Meshy_AI_Aromatic_Chicken_Biry_0515134600_texture.glb`;

    new window.QRCode(qrRef.current, {
      text: arUrl,
      width: QR_SIZE,
      height: QR_SIZE,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: 1, // QRCode.CorrectLevel.L — least dense, easiest to scan
    });

    generatedRef.current = true;
  }, [open, ready]);

  // Reset so QR can regenerate if panel is toggled (in case of hot-reload)
  const handleToggle = () => {
    if (open) {
      setOpen(false);
    } else {
      generatedRef.current = false;
      setOpen(true);
    }
  };

  return (
    <div className="ar-qr-wrapper">
      <button
        className="ar-qr-btn"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label="View in Augmented Reality — show QR code"
        title="Scan QR to view in AR"
      >
        <span className="ar-qr-btn-icon">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </span>
        View in AR
      </button>

      {open && (
        <div className="ar-qr-panel" role="dialog" aria-label="AR QR Code">
          <div className="ar-qr-panel-inner">
            <button
              className="ar-qr-close"
              onClick={() => setOpen(false)}
              aria-label="Close QR code panel"
            >
              ✕
            </button>
            <p className="ar-qr-label">Scan with your phone camera</p>
            {/* qr-container div: QRCode.js appends a <canvas> and <img> here */}
            <div
              ref={qrRef}
              id={`qr-container-${dishSlug}`}
              className="ar-qr-canvas"
            />
            <p className="ar-qr-hint">
              Works on iPhone (Safari) &amp; Android (Chrome)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
