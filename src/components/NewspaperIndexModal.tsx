import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface NewspaperIndexModalProps {
  open: boolean;
  onClose: () => void;
}

const FACTS: [string, string][] = [
  ['AMEAÇA', 'Extrema — ataca com as próprias garras; contato direto é fatal.'],
  ['AUDIÇÃO', 'Alta — reage a passos corridos e portas de ferro. Arrasta as unhas nas paredes ao procurar.'],
  ['BOTE', 'Agacha rente à lama com os olhos azul-gelo em brasa, trava a direção e dispara em investida explosiva; desviar para o lado o faz derrapar na parede, e o Flash [Q] interrompe o ataque com atordoamento extra (+1,6s).'],
  ['MEMÓRIA', 'Grava setores e esconderijos usados anteriormente pela vítima.'],
  ['ALERTA', 'Encara em silêncio inclinando o crânio sob o capacete; ao perseguir, solta três latidas fortes de raiva.'],
];

export function NewspaperIndexModal({ open, onClose }: NewspaperIndexModalProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [autoRot, setAutoRot] = useState(true);
  const [zoomFace, setZoomFace] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const sendMsg = (payload: Record<string, unknown>) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(payload, '*');
    } catch {
      // ignora caso iframe ainda carregue
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gazeta-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-6 overflow-y-auto backdrop-blur-[2px]"
    >
      <article className="relative w-full max-w-4xl my-auto rounded-[2px] border-2 border-[#4d3f2c] bg-[#dfd1b2] text-[#211a12] shadow-[0_32px_80px_rgba(0,0,0,0.9),inset_0_0_70px_rgba(92,66,30,0.22)] p-5 sm:p-8 ha-paper-sheet">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar índice da entidade"
          className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 border border-[#4a3a26]/50 bg-[#cfc09e]/75 hover:bg-[#7b191c] text-[#231b12] hover:text-white font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          Fechar
        </button>

        {/* Carimbo de arquivo desbloqueado */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute top-14 right-8 px-3 py-1 border-2 border-[#7b191c]/80 text-[#7b191c]/85 font-mono text-[11px] font-medium tracking-[0.2em] uppercase -rotate-6"
        >
          Desbloqueado
        </div>

        {/* Cabeçalho estilo jornal velho */}
        <header className="border-b-4 border-double border-[#2f2519] pb-3.5 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#3b2e1e]/45 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#4d3d28]">
            <span>ANO XXXI · Nº 317</span>
            <span>ARQUIVO H.A. · HA-017</span>
            <span>02:14 · NEBLINA</span>
          </div>
          <h2
            id="gazeta-title"
            className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold tracking-[0.05em] text-[#1a130b]"
          >
            Gazeta das Trincheiras
          </h2>
          <p className="mt-0.5 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#564530]">
            Índice de Ocorrências &amp; Entidades da Frente Norte
          </p>
        </header>

        {/* Corpo em duas colunas: modelo 3D girável + reportagem */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-[minmax(250px,330px)_1fr] gap-6 items-start">
          <div>
            <div className="relative w-full aspect-[4/5] border-2 border-[#34291c] bg-[#18130e] overflow-hidden shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
              <iframe
                ref={iframeRef}
                src={`${import.meta.env.BASE_URL}assets/aistudio/Ersatz_Viewer.html`}
                title="Modelo 3D girável do Cão de Trincheira (Ersatz)"
                className="w-full h-full border-0 block"
              />
            </div>

            <div className="mt-2 text-center font-mono text-[10px] tracking-[0.12em] uppercase text-[#5c4932]">
              ⇆ arraste para girar 360°
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-1">
              <button
                type="button"
                onClick={() => {
                  setAutoRot(false);
                  sendMsg({ type: 'ERSATZ_ROT', dir: -1 });
                }}
                className="py-1.5 border border-[#4d3d28]/60 bg-[#d5c6a3] hover:bg-[#c5b28a] font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#1e1710] cursor-pointer"
              >
                ◀ girar
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !zoomFace;
                  setZoomFace(next);
                  sendMsg({ type: 'ERSATZ_ZOOM', value: next });
                }}
                className={`py-1.5 border font-mono text-[9.5px] uppercase tracking-[0.06em] cursor-pointer ${
                  zoomFace
                    ? 'border-[#7b191c] bg-[#7b191c] text-white'
                    : 'border-[#4d3d28]/60 bg-[#d5c6a3] hover:bg-[#c5b28a] text-[#1e1710]'
                }`}
              >
                {zoomFace ? 'corpo' : 'rosto'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !autoRot;
                  setAutoRot(next);
                  sendMsg({ type: 'ERSATZ_AUTO', value: next });
                }}
                className={`py-1.5 border font-mono text-[9.5px] uppercase tracking-[0.06em] cursor-pointer ${
                  autoRot
                    ? 'border-[#2f2519] bg-[#2f2519] text-[#efe5ce]'
                    : 'border-[#4d3d28]/60 bg-[#d5c6a3] hover:bg-[#c5b28a] text-[#1e1710]'
                }`}
              >
                auto
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoRot(false);
                  sendMsg({ type: 'ERSATZ_ROT', dir: 1 });
                }}
                className="py-1.5 border border-[#4d3d28]/60 bg-[#d5c6a3] hover:bg-[#c5b28a] font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#1e1710] cursor-pointer"
              >
                girar ▶
              </button>
            </div>

            <p className="mt-2 font-serif italic text-[12px] leading-snug text-[#4e3e2a]">
              Fig. 1 — Reconstrução em 3D recuperada da pasta HA-017 após a conclusão do Caso 01.
            </p>
          </div>

          <div className="min-w-0">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#7b191c]">
              Registro · Entidade 01
            </div>
            <h3 className="mt-1 font-display text-3xl font-semibold tracking-[0.03em] text-[#19120b]">
              Cão de Trincheira
            </h3>
            <div className="mt-0.5 font-serif italic text-sm text-[#4e3e2a]">
              Codinome: &ldquo;Ersatz&rdquo; — A Sentinela das Trincheiras
            </div>

            <div className="mt-4 space-y-3 font-serif text-[15px] leading-relaxed text-[#251c12] md:text-justify">
              <p>
                Relatos da frente norte descrevem uma figura corcunda de pelagem negra coberta por
                um sobretudo militar encharcado de lama, cuja cabeça se esconde sob um capacete
                Brodie enferrujado. Uma cauda escura projeta-se do lado esquerdo do ventre e curva-se
                para cima. Na escuridão, apenas dois olhos azul-gelo de tamanhos diferentes brilham
                sob a aba negra — e, quando inclina o crânio, um terceiro olho espreita da sombra.
              </p>
              <p>
                Segundo os arquivos da H.A., criaturas como o Ersatz não pertencem a este plano:
                quando surgem, distorcem o terreno ao redor para erguer um habitat de caça feito de
                lama, arame farpado e abrigos sem saída. Desprovido de armas, rasga as vítimas com
                as próprias garras, arranhando paredes e derrubando objetos enquanto ronda sempre
                próximo do alvo. Quando encontra linha de visão, agacha rente à lama e dispara um
                bote explosivo — errar o salto contra o concreto é uma das poucas brechas para
                sobreviver.
              </p>
            </div>

            <dl className="mt-5 border-t border-b border-[#3a2e1f]/45 divide-y divide-[#3a2e1f]/25">
              {FACTS.map(([label, val]) => (
                <div key={label} className="py-2 flex flex-col sm:flex-row sm:gap-3 text-[13px]">
                  <dt className="shrink-0 w-28 font-mono font-semibold text-[10.5px] tracking-[0.14em] uppercase text-[#5c1c1e]">
                    {label}
                  </dt>
                  <dd className="text-[#261d13]">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <footer className="mt-5 pt-3 border-t border-[#3b2e1e]/40 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#5a4934]">
          <span>Fonte: Arquivo H.A. · Frente Norte</span>
          <span>Acesso liberado ao concluir o Caso 01</span>
        </footer>
      </article>
    </div>
  );
}
