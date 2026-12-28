"use client";

import QRCode from "qrcode";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface QrCodeSvgProps {
  value: string;
  size?: number;
  label: string;
  downloadFileName?: string;
  showDownload?: boolean;
}

/**
 * Generates crisp local QR codes via HTML5 Canvas (`qrcode` library) with zero
 * third-party QR tracking requests and zero `dangerouslySetInnerHTML`.
 */
export function QrCodeSvg({
  value,
  size = 188,
  label,
  downloadFileName = "wedding-qr.png",
  showDownload = false,
}: QrCodeSvgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !value) return;
    let active = true;

    QRCode.toCanvas(
      canvas,
      value,
      {
        width: size,
        margin: 2,
        color: {
          dark: "#253027",
          light: "#FAFAF6",
        },
        errorCorrectionLevel: "M",
      },
      (err) => {
        if (!err && active) {
          setReady(true);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [value, size]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = downloadFileName;
    link.click();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[4px] shadow-sm inline-flex">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          aria-label={label}
          className="block rounded-[2px]"
        />
      </div>
      {showDownload && ready ? (
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-wax)] hover:underline underline-offset-4 min-h-[44px] px-3 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
          Lưu Ảnh Mã QR
        </button>
      ) : null}
    </div>
  );
}
