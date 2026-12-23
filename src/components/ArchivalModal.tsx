import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ArchivalModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  body: string[];
  stamp?: string;
  showEmblem?: boolean;
}

const EMBLEM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-22_at_14.36.26_0da8b7a6.jpeg`;

export function ArchivalModal({
  open,
  onClose,
  eyebrow,
  title,
  body,
  stamp,
  showEmblem = false,
}: ArchivalModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/78 backdrop-blur-[3px] ha-curtain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ha-modal-title"
    >
      <div className="ha-paper-sheet relative w-full max-w-lg border border-[#725c3d] p-7 sm:p-9 text-[#211810] shadow-[0_28px_80px_rgba(0,0,0,0.92),inset_0_0_40px_rgba(78,52,22,0.22)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar documento"
          className="absolute top-3.5 right-3.5 w-10 h-10 inline-flex items-center justify-center text-[#4a3925] hover:text-[#18120c] hover:bg-[#18120c]/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7b191c]"
        >
          <X className="w-4 h-4" />
        </button>

        {showEmblem && (
          <div className="mb-5 w-16 h-16 overflow-hidden border border-[#541114] bg-[#78181b] shadow-md">
            <img
              src={EMBLEM_SRC}
              alt="Emblema da H.A."
              className="w-full h-full object-cover scale-125"
            />
          </div>
        )}

        <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7b191c]">
          {eyebrow}
        </div>

        <h2
          id="ha-modal-title"
          className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#18120b]"
        >
          {title}
        </h2>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 py-2.5 px-3 border border-[#725c3d]/45 bg-[#cbb995]/45 font-mono text-[10px] tracking-[0.12em] uppercase text-[#3f301e]">
          <div>
            <dt className="text-[#6d5940]">De:</dt>
            <dd className="font-semibold text-[#1f170f]">Direção H.A.</dd>
          </div>
          <div>
            <dt className="text-[#6d5940]">Para:</dt>
            <dd className="font-semibold text-[#1f170f]">Operador Nível 04</dd>
          </div>
          <div>
            <dt className="text-[#6d5940]">Classificação:</dt>
            <dd className="font-semibold text-[#7b191c]">{stamp || 'Uso interno'}</dd>
          </div>
          <div>
            <dt className="text-[#6d5940]">Protocolo:</dt>
            <dd className="font-semibold text-[#1f170f]">Setor Norte · A-01</dd>
          </div>
        </dl>

        <div className="mt-4 pt-4 border-t border-[#725c3d]/40 space-y-3.5 text-[15px] leading-relaxed text-[#2c2116]">
          {body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#725c3d]/35 flex items-center justify-between gap-4">
          {stamp ? (
            <span className="px-2.5 py-1 border border-[#7b191c]/75 font-mono text-[10px] tracking-[0.18em] uppercase text-[#7b191c]">
              {stamp}
            </span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1b140e] text-[#e8dec7] font-mono text-[11px] tracking-[0.16em] uppercase hover:bg-[#7b191c] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7b191c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dfd2b6]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
