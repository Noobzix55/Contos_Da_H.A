/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import {
  playPaperRustle,
  playStampThud,
  stopHubAmbience,
  toggleHubAmbience,
} from './audio/hubAudio';
import { ArchivalModal } from './components/ArchivalModal';
import { DossierFolder, type DossierCase } from './components/DossierFolder';
import { DrawerIntro } from './components/DrawerIntro';
import { NewspaperIndexModal } from './components/NewspaperIndexModal';

const EMBLEM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-22_at_14.36.26_0da8b7a6.jpeg`;

const CASES: DossierCase[] = [
  {
    id: 'campo-trincheiras',
    code: 'HA-017',
    tabLabel: 'Caso 01',
    title: 'Campo de Trincheiras',
    subtitle: 'Registro preservado das 02:14 · Frente Norte',
    yearLabel: 'Frente Norte · 02:14',
    genreLabel: 'Terror em 1ª pessoa',
    summary:
      'Quando essas criaturas surgem, distorcem o mundo ao redor para moldá-lo em seu habitat de caça — transformando o setor em lama, arame farpado e abrigos sem fim. Três selos sustentam a fenda aberta.',
    statusLabel: 'Dossiê disponível para consulta',
    openable: true,
    stampText: 'Liberado',
    gameUrl: `${import.meta.env.BASE_URL}assets/aistudio/Campo_Trincheiras_PS1.html`,
    entityLabel: 'Entidade desconhecida',
    entityImage: `${import.meta.env.BASE_URL}assets/aistudio/download_4558453f.jpg`,
  },
  {
    id: 'caso-02',
    code: 'HA-024',
    tabLabel: 'Caso 02',
    title: 'Registro em catalogação',
    subtitle: 'Material físico retido na ala leste',
    yearLabel: 'Data omitida',
    genreLabel: 'Dossiê lacrado',
    summary:
      'As páginas deste relatório permanecem retidas pela direção. O acesso só será autorizado após a revisão dos anexos.',
    statusLabel: 'Lacrado',
    openable: false,
    stampText: 'Restrito',
    memoText:
      'Este dossiê ainda está passando por catalogação e verificação pela direção da H.A. Nenhuma gravação ou transcrição foi liberada até o momento.',
  },
  {
    id: 'caso-03',
    code: 'HA-039',
    tabLabel: 'Caso 03',
    title: 'Fita danificada',
    subtitle: 'Sinal recuperado parcialmente',
    yearLabel: 'Data omitida',
    genreLabel: 'Dossiê lacrado',
    summary:
      'O suporte magnético chegou ao arquivo com perda grave de imagem e áudio. A restauração segue sob sigilo.',
    statusLabel: 'Em restauração',
    openable: false,
    stampText: 'Sigilo',
    memoText:
      'O material do Caso 03 encontra-se sob análise técnica para recuperação do conteúdo. Assim que o registro for estabilizado, a pasta será liberada nesta mesa.',
  },
];

export default function App() {
  const [activeGame, setActiveGame] = useState<DossierCase | null>(null);
  const [openingCase, setOpeningCase] = useState<DossierCase | null>(null);
  const [memoCase, setMemoCase] = useState<DossierCase | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [showDrawer, setShowDrawer] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [ersatzUnlocked, setErsatzUnlocked] = useState(() => {
    try {
      return window.localStorage.getItem('ha_unlocked_ersatz') === '1';
    } catch {
      return false;
    }
  });
  const timerRef = useRef<number | null>(null);

  const syncUnlockFromStorage = useCallback(() => {
    try {
      if (window.localStorage.getItem('ha_unlocked_ersatz') === '1') {
        setErsatzUnlocked(true);
      }
    } catch {
      // ignora erro de armazenamento
    }
  }, []);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (data && data.type === 'HA_CASE_COMPLETE' && data.entityId === 'ersatz') {
        try {
          window.localStorage.setItem('ha_unlocked_ersatz', '1');
        } catch {
          // ignora erro de armazenamento
        }
        setErsatzUnlocked(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      stopHubAmbience();
    };
  }, []);

  const handleDrawerComplete = useCallback(() => {
    setShowDrawer(false);
  }, []);

  const handleCloseIndex = useCallback(() => {
    setIndexOpen(false);
  }, []);

  const handleResetSave = () => {
    if (!window.confirm('Apagar o progresso salvo? O índice da entidade será bloqueado novamente.')) return;
    try {
      window.localStorage.removeItem('ha_unlocked_ersatz');
    } catch {
      // ignora erro de armazenamento
    }
    setErsatzUnlocked(false);
    playStampThud();
  };

  const handleResetSave = () => {
    try {
      window.localStorage.removeItem('ha_unlocked_ersatz');
    } catch {
      // ignora erro de armazenamento
    }
    setErsatzUnlocked(false);
    setIndexOpen(false);
    playStampThud();
  };

  const handleToggleSound = () => {
    const nowMuted = toggleHubAmbience();
    setSoundOn(!nowMuted);
  };

  const handleSelectCase = (item: DossierCase) => {
    if (!item.openable || !item.gameUrl) {
      playStampThud();
      setMemoCase(item);
      return;
    }
    playPaperRustle();
    playStampThud();
    stopHubAmbience();
    setSoundOn(false);
    setOpeningCase(item);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActiveGame(item);
      setOpeningCase(null);
      timerRef.current = null;
    }, 1150);
  };

  const handleReturnToHub = () => {
    syncUnlockFromStorage();
    setActiveGame(null);
    setOpeningCase(null);
  };

  if (activeGame && activeGame.gameUrl) {
    return (
      <main className="relative w-screen h-screen bg-[#050506] overflow-hidden">
        <iframe
          src={activeGame.gameUrl}
          title={`${activeGame.title} — Contos Da H.A`}
          allow="autoplay; fullscreen"
          className="w-full h-full border-0 block"
        />
        <button
          type="button"
          onClick={handleReturnToHub}
          aria-label="Voltar ao arquivo Contos Da H.A"
          className="fixed top-2.5 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0e0a09]/70 hover:bg-[#7b191c]/90 text-[#e8dec7]/80 hover:text-white border border-[#e8dec7]/20 hover:border-[#d65b5f]/60 font-mono text-[10.5px] tracking-[0.14em] uppercase transition-all opacity-45 hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c94a4d] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Arquivo H.A.
        </button>
      </main>
    );
  }

  const primaryCase: DossierCase = {
    ...CASES[0],
    entityLabel: ersatzUnlocked ? 'Cão de Trincheira (Ersatz)' : 'Entidade desconhecida',
  };
  const sealedCases = CASES.slice(1);

  return (
    <div className="relative min-h-screen w-full bg-[#0b0908] text-[#e8dec7] overflow-x-hidden flex flex-col">
      {/* Iluminação radial sombria e textura sutil de arquivo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_58%_at_50%_18%,rgba(124,26,29,0.22),transparent_68%),radial-gradient(ellipse_65%_55%_at_50%_100%,rgba(42,24,16,0.26),transparent_72%)]"
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 ha-grain opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.85)]"
      />

      {/* Cabeçalho minimalista da organização */}
      <header className="relative z-10 w-full border-b border-[#e8dec7]/10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden border border-[#8e282b]/70 bg-[#78181b] shadow-[0_4px_14px_rgba(0,0,0,0.55)]">
              <img
                src={EMBLEM_SRC}
                alt="Insígnia da organização H.A."
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-display text-base sm:text-lg font-semibold tracking-[0.08em] text-[#f0e7d4] truncate">
                Contos Da H.A
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-[#6e6353] text-xs"
              >
                ·
              </span>
              <span className="hidden sm:inline text-xs font-mono tracking-[0.1em] text-[#9b8f7a]">
                Arquivo de Ocorrências
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-5 sm:gap-6 shrink-0" aria-label="Opções do arquivo">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundOn}
              className="inline-flex items-center gap-2 min-h-[40px] text-xs font-mono tracking-[0.1em] text-[#b9ae97] hover:text-[#f0e7d4] transition-colors cursor-pointer focus:outline-none focus-visible:underline underline-offset-4"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#cf5558]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{soundOn ? 'Som ligado' : 'Som desligado'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetSave}
              className="min-h-[40px] text-xs font-mono tracking-[0.1em] text-[#b9ae97] hover:text-[#cf5558] hover:underline underline-offset-4 transition-colors cursor-pointer focus:outline-none focus-visible:underline"
            >
              Resetar save
            </button>
            <button
              type="button"
              onClick={() => {
                playStampThud();
                setAboutOpen(true);
              }}
              className="min-h-[40px] text-xs font-mono tracking-[0.1em] text-[#b9ae97] hover:text-[#f0e7d4] hover:underline underline-offset-4 transition-colors cursor-pointer focus:outline-none focus-visible:underline"
            >
              Sobre a H.A.
            </button>
            <button
              type="button"
              onClick={handleResetSave}
              className="min-h-[40px] text-xs font-mono tracking-[0.1em] text-[#b9ae97] hover:text-[#cf5558] hover:underline underline-offset-4 transition-colors cursor-pointer focus:outline-none focus-visible:underline"
            >
              Resetar save
            </button>
          </nav>
        </div>
      </header>

      {/* Mesa principal de dossiês */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-5xl px-5 sm:px-8 py-12 sm:py-16 flex flex-col justify-center">
        {/* Identidade e título central */}
        <section className="ha-rise text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="mx-auto mb-5 w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border border-[#8e282b]/75 bg-[#78181b] shadow-[0_14px_38px_rgba(120,24,27,0.35),0_8px_24px_rgba(0,0,0,0.75)]">
            <img
              src={EMBLEM_SRC}
              alt="Selo da organização H.A."
              className="w-full h-full object-cover scale-125"
            />
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-semibold tracking-[0.07em] text-[#f2ead8] leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Contos Da H.A
          </h1>

          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#b2a690]">
            Cada pasta abaixo guarda um relato recolhido e arquivado pela organização.
            Selecione um dossiê liberado para abrir o registro.
          </p>
        </section>

        {/* Dossiê principal liberado */}
        <section
          aria-label="Dossiê liberado"
          className="ha-rise"
          style={{ animationDelay: '0.1s' }}
        >
          <DossierFolder
            item={primaryCase}
            primary
            entityUnlocked={ersatzUnlocked}
            onSelect={handleSelectCase}
            onOpenIndex={() => {
              playPaperRustle();
              setIndexOpen(true);
            }}
            onHover={playPaperRustle}
          />
        </section>

        {/* Pastas secundárias lacradas */}
        <section
          aria-label="Outros registros do arquivo"
          className="ha-rise mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          style={{ animationDelay: '0.18s' }}
        >
          {sealedCases.map((item) => (
            <DossierFolder
              key={item.id}
              item={item}
              onSelect={handleSelectCase}
              onHover={playPaperRustle}
            />
          ))}
        </section>
      </main>

      {/* Rodapé discreto */}
      <footer className="relative z-10 w-full border-t border-[#e8dec7]/10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] font-mono text-[#7c7261]">
          <span>Contos Da H.A</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowDrawer(true)}
              className="text-[#9b8f7a] hover:text-[#e8dec7] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Rever gaveta
            </button>
            <span aria-hidden="true">·</span>
            <span>Use fones de ouvido ao abrir os registros.</span>
          </div>
        </div>
      </footer>

      {/* Animação inicial da gaveta abrindo e dispondo os arquivos */}
      {showDrawer && !activeGame && <DrawerIntro onComplete={handleDrawerComplete} />}

      {/* Transição de entrada dentro da pasta do arquivo */}
      {openingCase && (
        <div
          aria-live="polite"
          className="fixed inset-0 z-50 overflow-hidden bg-[#050608] flex items-center justify-center ha-curtain"
        >
          {/* Capa esquerda e direita da pasta que se abrem */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 bg-[#16110e] border-r border-[#8e282b]/65 ha-cover-left shadow-[18px_0_50px_rgba(0,0,0,0.85)]"
          >
            <div className="absolute inset-0 ha-grain opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_90%_50%,rgba(124,26,29,0.22),transparent_65%)]" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 bg-[#16110e] border-l border-[#8e282b]/65 ha-cover-right shadow-[-18px_0_50px_rgba(0,0,0,0.85)]"
          >
            <div className="absolute inset-0 ha-grain opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_10%_50%,rgba(124,26,29,0.22),transparent_65%)]" />
          </div>

          {/* Selo e cabeçalho entrando em profundidade */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 ha-file-zoom">
            <div className="w-20 h-20 overflow-hidden border border-[#8e282b] bg-[#78181b] shadow-[0_0_56px_rgba(124,26,29,0.55)]">
              <img
                src={EMBLEM_SRC}
                alt=""
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <div className="mt-6 font-mono text-[11px] tracking-[0.22em] uppercase text-[#cf696c]">
              Abrindo pasta {openingCase.code} · Entrando no registro
            </div>
            <div className="mt-2 font-display text-2xl sm:text-3xl tracking-[0.06em] text-[#f0e7d4]">
              {openingCase.title}
            </div>
          </div>
        </div>
      )}

      {/* Modal informativo da organização H.A. */}
      <ArchivalModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        eyebrow="Documento institucional"
        title="Organização H.A."
        stamp="Acesso interno"
        showEmblem
        body={[
          'A H.A. reúne relatos, fitas e evidências ligadas a ocorrências que não constam em registros públicos. Todo material recuperado é catalogado em pastas individuais antes de ser liberado para consulta.',
          'Cada dossiê nesta mesa abre uma reconstrução independente. O primeiro arquivo disponível — Caso 01: Campo de Trincheiras — preserva os acontecimentos registrados às 02:14 na frente norte.',
        ]}
      />

      {/* Modal de nota para pastas lacradas */}
      <ArchivalModal
        open={memoCase !== null}
        onClose={() => setMemoCase(null)}
        eyebrow={memoCase ? `${memoCase.tabLabel} · ${memoCase.code}` : ''}
        title={memoCase ? memoCase.title : ''}
        stamp={memoCase?.stampText}
        body={memoCase?.memoText ? [memoCase.memoText] : []}
      />

      {/* Índice 3D em estilo jornal velho (desbloqueado após concluir o Caso 01) */}
      <NewspaperIndexModal open={indexOpen} onClose={handleCloseIndex} />
    </div>
  );
}
