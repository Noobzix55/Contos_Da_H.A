import { useEffect, useState } from 'react';
import { playDrawerSlide, playPaperRustle, playStampThud } from '../audio/hubAudio';

interface DrawerIntroProps {
  onComplete: () => void;
}

const EMBLEM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-22_at_14.36.26_0da8b7a6.jpeg`;

const FOLDERS = [
  { id: 'c1', label: 'Caso 01 · HA-017', title: 'Campo de Trincheiras', primary: true },
  { id: 'c2', label: 'Caso 02 · HA-024', title: 'Registro em catalogação', primary: false },
  { id: 'c3', label: 'Caso 03 · HA-039', title: 'Fita danificada', primary: false },
];

export function DrawerIntro({ onComplete }: DrawerIntroProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'dealing' | 'fade'>('closed');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => {
      setPhase('opening');
      playDrawerSlide();
    }, 360);
    const t2 = window.setTimeout(() => {
      setPhase('dealing');
      playPaperRustle();
    }, 1260);
    const t3 = window.setTimeout(() => {
      playStampThud();
    }, 1720);
    const t4 = window.setTimeout(() => {
      setPhase('fade');
    }, 2480);
    const t5 = window.setTimeout(() => {
      onComplete();
    }, 2980);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [onComplete]);

  const drawerOpen = phase === 'opening' || phase === 'dealing' || phase === 'fade';
  const dealing = phase === 'dealing' || phase === 'fade';

  return (
    <div
      role="region"
      aria-label="Abertura da gaveta de arquivos H.A."
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#090706] transition-opacity duration-500 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Foco quente de luminária sobre o arquivo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_40%,rgba(164,122,74,0.18),rgba(124,26,29,0.10)_42%,rgba(0,0,0,0.92)_82%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 ha-grain opacity-75" />

      {/* Gabinete de aço e gaveta se abrindo em perspectiva */}
      <div className="relative w-full max-w-2xl px-6 flex flex-col items-center">
        <div className="mb-2 px-3 py-1 border border-[#8e282b]/50 bg-[#1a0b0c]/75 font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#cfa2a3]">
          Gaveta A-01 · Setor Norte · Acesso Nível 04
        </div>
        <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase text-[#a8987e]/85">
          <span>Contos Da H.A</span>
          <span aria-hidden="true">·</span>
          <span>
            {phase === 'closed' && 'Abrindo arquivo restrito'}
            {phase === 'opening' && 'Puxando gaveta 01–03'}
            {(phase === 'dealing' || phase === 'fade') && 'Dispondo pastas na mesa'}
          </span>
        </div>

        {/* Palco 3D da gaveta */}
        <div className="relative w-full max-w-lg h-[310px] sm:h-[340px]" style={{ perspective: '1000px' }}>
          {/* Corpo traseiro do gabinete metálico */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-2 bottom-20 bg-[#141210] border border-[#3a332b] shadow-[0_30px_80px_rgba(0,0,0,0.92),inset_0_0_40px_rgba(0,0,0,0.9)]"
          >
            {/* Vão escuro interno da gaveta */}
            <div className="absolute inset-3 bg-[#090807] border border-[#2a241e]" />
          </div>

          {/* Gaveta deslizando para fora em direção ao jogador */}
          <div
            className={`relative mx-auto w-[92%] h-[215px] mt-7 transition-transform duration-700 ease-[cubic-bezier(0.22,0.85,0.28,1)] ${
              drawerOpen ? 'translate-y-[82px] scale-[1.04]' : 'translate-y-0 scale-100'
            }`}
          >
            {/* Interior da gaveta com as 3 pastas em pé */}
            <div className="absolute inset-x-3 top-2 bottom-8 bg-[#120e0b] border-x border-t border-[#423930] overflow-visible shadow-[inset_0_16px_30px_rgba(0,0,0,0.85)]">
              {FOLDERS.map((folder, idx) => {
                // Posição na fila dentro da gaveta -> arco saindo para a mesa
                const restTop = idx === 0 ? 18 : idx === 1 ? 34 : 50;
                const dealTransform =
                  idx === 0
                    ? 'translate(-50%, -152px) scale(1.06) rotate(-1deg)'
                    : idx === 1
                    ? 'translate(-92%, -104px) scale(0.84) rotate(-8deg)'
                    : 'translate(-8%, -100px) scale(0.84) rotate(7deg)';

                return (
                  <div
                    key={folder.id}
                    style={{
                      top: `${restTop}px`,
                      zIndex: 30 - idx,
                      transitionDelay: `${idx * 140}ms`,
                      transform: dealing
                        ? dealTransform
                        : drawerOpen
                        ? `translate(-50%, -${16 - idx * 4}px) scale(${0.98 - idx * 0.03})`
                        : 'translate(-50%, 0) scale(0.95)',
                    }}
                    className={`absolute left-1/2 w-[82%] h-[112px] rounded-sm border transition-all duration-700 ease-[cubic-bezier(0.18,0.82,0.24,1)] ${
                      folder.primary
                        ? 'ha-manila border-[#7a633e] shadow-[0_18px_36px_rgba(0,0,0,0.75)]'
                        : 'ha-sealed border-[#4d3933] shadow-[0_14px_28px_rgba(0,0,0,0.75)]'
                    }`}
                  >
                    {/* Aba da pasta */}
                    <div
                      className={`absolute -top-5 left-3 px-2.5 py-0.5 rounded-t-sm border border-b-0 font-mono text-[9.5px] tracking-[0.14em] uppercase ${
                        folder.primary
                          ? 'ha-manila border-[#7a633e] text-[#2a1f14]'
                          : 'ha-sealed border-[#4d3933] text-[#a59480]'
                      }`}
                    >
                      {folder.label}
                    </div>
                    <div className="p-3.5 flex items-center gap-3">
                      {folder.primary && (
                        <div className="w-11 h-11 shrink-0 overflow-hidden border border-[#5a1417] bg-[#78181b]">
                          <img
                            src={EMBLEM_SRC}
                            alt=""
                            className="w-full h-full object-cover scale-125"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div
                          className={`font-display text-sm sm:text-base font-semibold tracking-[0.04em] truncate ${
                            folder.primary ? 'text-[#1b140d]' : 'text-[#cfc2ad]'
                          }`}
                        >
                          {folder.title}
                        </div>
                        <div
                          className={`mt-1 font-mono text-[9.5px] tracking-[0.12em] uppercase ${
                            folder.primary ? 'text-[#7b191c]' : 'text-[#8e4447]'
                          }`}
                        >
                          {folder.primary ? 'Liberado' : 'Lacrado'}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Frente metálica pesada da gaveta com puxador de latão */}
            <div className="relative z-40 mt-[92px] h-[112px] w-full bg-gradient-to-b from-[#2c2823] via-[#211d19] to-[#15120f] border-2 border-[#4d443a] rounded-[2px] shadow-[0_24px_45px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,244,218,0.16)] flex flex-col items-center justify-center">
              {/* Porta-etiqueta de latão */}
              <div className="w-36 px-3 py-1 bg-[#d8c8a2] border-2 border-[#7e6438] text-center font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#1f170f] shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)]">
                H.A. · 01 — 03
              </div>
              {/* Puxador metálico */}
              <div className="mt-4 w-28 h-3.5 rounded-sm bg-gradient-to-b from-[#9c7e49] via-[#745a2f] to-[#3f3018] border border-[#2a1f0f] shadow-[0_5px_10px_rgba(0,0,0,0.75)]" />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-6 right-6 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#b5a68f] hover:text-[#f2ead8] border border-[#e8dec7]/20 hover:border-[#e8dec7]/50 bg-[#120e0b]/70 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c94a4d]"
      >
        Pular
      </button>
    </div>
  );
}
