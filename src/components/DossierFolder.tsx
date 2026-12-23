import { ArrowUpRight, BookOpen, Lock } from 'lucide-react';

export interface DossierCase {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  yearLabel: string;
  genreLabel: string;
  summary: string;
  statusLabel: string;
  openable: boolean;
  stampText: string;
  memoText?: string;
  gameUrl?: string;
  entityLabel?: string;
  entityImage?: string;
}

interface DossierFolderProps {
  item: DossierCase;
  primary?: boolean;
  entityUnlocked?: boolean;
  onSelect: (item: DossierCase) => void;
  onOpenIndex?: (item: DossierCase) => void;
  onHover?: () => void;
}

export function DossierFolder({
  item,
  primary = false,
  entityUnlocked = false,
  onSelect,
  onOpenIndex,
  onHover,
}: DossierFolderProps) {
  if (primary && item.openable) {
    return (
      <div className="group relative w-full text-left">
        {/* Sombra de apoio sobre a mesa escura */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-3 -bottom-4 top-6 rounded-sm bg-black/70 blur-xl transition-opacity duration-300 group-hover:opacity-90 opacity-65"
        />

        {/* Aba superior da pasta física */}
        <div className="relative z-10 flex items-end pl-5">
          <div className="ha-manila border border-b-0 border-[#7d6643] rounded-t-sm px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#2a1f14] uppercase tabular-nums shadow-[0_-4px_10px_rgba(0,0,0,0.3)]">
            {item.tabLabel}
          </div>
          <div className="ml-auto pr-5 pb-1 font-mono text-[11px] tracking-[0.12em] text-[#9b8d75] tabular-nums hidden sm:block">
            {item.code}
          </div>
        </div>

        {/* Folhas internas que deslizam para fora no hover */}
        <div
          aria-hidden="true"
          className="ha-paper-sheet ha-folder-motion pointer-events-none absolute inset-x-4 top-5 h-16 rounded-t-[2px] border border-[#8f7957]/70 shadow-md transition-transform duration-300 ease-out group-hover:-translate-y-4 group-hover:-rotate-[0.6deg]"
        >
          <div className="px-5 pt-2.5 flex items-center justify-between text-[10px] font-mono tracking-[0.14em] text-[#5e4b33]/75 uppercase">
            <span>Registro interno · 02:14</span>
            <span>Página 01</span>
          </div>
        </div>

        {/* Corpo principal da pasta manila */}
        <div className="ha-manila ha-folder-motion relative z-20 rounded-sm rounded-tl-none border border-[#6e5838] border-l-4 border-l-[#7b191c] p-6 sm:p-8 shadow-[0_22px_50px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,248,225,0.45)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
          {/* Vinco sutil no topo */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#fff6de]/50 via-[#fff6de]/20 to-transparent"
          />

          <button
            type="button"
            onClick={() => onSelect(item)}
            onMouseEnter={onHover}
            className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c94a4d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#c8b38b] rounded-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              {/* Selo visual: interrogação animada até zerar; foto de referência após concluir */}
              {entityUnlocked && item.entityImage ? (
                <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 overflow-hidden border border-[#541114] bg-[#130c0b] shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
                  <img
                    src={item.entityImage}
                    alt={item.entityLabel || 'Registro visual desbloqueado'}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 shadow-[inset_0_0_22px_rgba(0,0,0,0.42)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 right-1 px-1 py-0.5 bg-[#7b191c]/90 text-[#f5ede0] font-mono text-[8px] tracking-[0.12em] uppercase"
                  >
                    arq
                  </span>
                </div>
              ) : (
                <div
                  aria-label="Entidade não identificada"
                  className="ha-mystery-frame relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 overflow-hidden border border-[#5e1d20] shadow-[0_8px_22px_rgba(0,0,0,0.48),inset_0_0_24px_rgba(0,0,0,0.75)] flex items-center justify-center"
                >
                  <div
                    aria-hidden="true"
                    className="ha-mystery-scan pointer-events-none absolute inset-x-0 top-0 h-8"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-[#d8cbb0]/45"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-[#d8cbb0]/45"
                  />
                  <span
                    aria-hidden="true"
                    className="ha-mystery-glyph font-display text-5xl sm:text-6xl font-bold text-[#e7dcc4] select-none leading-none"
                  >
                    ?
                  </span>
                </div>
              )}

              {/* Conteúdo editorial da pasta */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#4f3d28] tabular-nums">
                  <span>{item.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.yearLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.genreLabel}</span>
                </div>

                <div className="mt-2 flex items-start justify-between gap-4">
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.04em] text-[#1a130c] leading-tight">
                    {item.title}
                  </h2>
                  {/* Carimbo de acesso liberado */}
                  <span className="shrink-0 mt-1 px-2.5 py-1 border-2 border-[#7b191c]/80 text-[#7b191c] font-mono text-[10px] font-medium tracking-[0.18em] uppercase -rotate-6 select-none hidden md:inline-block">
                    {item.stampText}
                  </span>
                </div>

                <p className="mt-1 text-sm italic text-[#4a3925]">{item.subtitle}</p>

                <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[#281f15]">
                  {item.summary}
                </p>

                {/* Manifesto de anexos da pasta (sem spoiler da criatura) */}
                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#433322]">
                  <span className="px-2 py-0.5 border border-[#6e5838]/55 bg-[#d6c49f]/65">
                    Fita {item.code}
                  </span>
                  <span className="px-2 py-0.5 border border-[#6e5838]/55 bg-[#d6c49f]/65">
                    Câmera de Campo
                  </span>
                  <span className="px-2 py-0.5 border border-[#6e5838]/55 bg-[#d6c49f]/65">
                    3 Anexos
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] font-mono text-[#4a3925]">
                    {item.statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 border border-[#1a130c]/25 bg-[#1a130c]/5 group-hover:bg-[#7b191c] group-hover:border-[#7b191c] group-hover:text-[#f7efe0] font-mono text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#1a130c] transition-colors">
                    Abrir pasta
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* Barra do índice da entidade (desbloqueado ao concluir a fase) */}
          {item.entityLabel && (
            <div className="mt-5 pt-4 border-t border-[#6f5939]/45 flex flex-wrap items-center justify-between gap-3">
              {entityUnlocked ? (
                <>
                  <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-[#5c1618]">
                    <BookOpen className="w-3.5 h-3.5" />
                    Índice liberado: {item.entityLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenIndex?.(item)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#7b191c]/75 bg-[#7b191c] hover:bg-[#5e1214] text-[#f5ede0] font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a130c]"
                  >
                    Abrir índice 3D
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[#5a4832]">
                  <span className="inline-flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#7a3335]" />
                    Índice bloqueado: {item.entityLabel}
                  </span>
                  <span className="uppercase tracking-[0.1em] text-[#6d5940]">
                    Conclua o caso para desbloquear
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onMouseEnter={onHover}
      className="group relative w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a83639] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0908] rounded-sm"
    >
      {/* Aba da pasta lacrada */}
      <div className="relative z-10 flex items-end pl-4">
        <div className="ha-sealed border border-b-0 border-[#42322e] rounded-t-sm px-3.5 py-1 font-mono text-[10.5px] tracking-[0.14em] text-[#9b8d7a] uppercase tabular-nums">
          {item.tabLabel}
        </div>
      </div>

      {/* Corpo da pasta lacrada */}
      <div className="ha-sealed ha-folder-motion relative z-20 rounded-sm rounded-tl-none border border-[#3c2d29] border-l-4 border-l-[#6a2629] p-5 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-[#6e2427] shadow-[0_14px_34px_rgba(0,0,0,0.6)]">
        <div className="flex items-start gap-3.5">
          {/* Miniatura com ? animado para dossiês ainda não concluídos */}
          <div
            aria-hidden="true"
            className="ha-mystery-frame relative shrink-0 w-14 h-14 overflow-hidden border border-[#562124] shadow-[0_4px_14px_rgba(0,0,0,0.55),inset_0_0_16px_rgba(0,0,0,0.8)] flex items-center justify-center"
          >
            <div className="ha-mystery-scan pointer-events-none absolute inset-x-0 top-0 h-5" />
            <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#d8cbb0]/40" />
            <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#d8cbb0]/40" />
            <span className="ha-mystery-glyph font-display text-3xl font-bold text-[#dfd2b8] select-none leading-none">
              ?
            </span>
          </div>
          <div className="flex-1 min-w-0 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-[#8f7f6a] tabular-nums">
                {item.code}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {item.yearLabel}
              </div>
              <h3 className="mt-1 font-display text-lg font-medium tracking-[0.04em] text-[#cfc3ad] group-hover:text-[#ece3d1] transition-colors">
                {item.title}
              </h3>
            </div>
            <Lock
              aria-hidden="true"
              className="w-4 h-4 shrink-0 mt-1 text-[#993337] transition-transform duration-200 group-hover:scale-110"
            />
          </div>
        </div>

        <p className="mt-2.5 text-[14px] leading-relaxed text-[#9f9380]">
          {item.summary}
        </p>

        <div className="mt-4 pt-3 border-t border-[#3b2e2a] flex items-center justify-between text-[11px] font-mono tracking-[0.12em] uppercase">
          <span className="text-[#9e4548]">{item.stampText}</span>
          <span className="text-[#8d806e] group-hover:text-[#e2d6bf] transition-colors">
            Ler nota
          </span>
        </div>
      </div>
    </button>
  );
}
