"use client";

// Trazido da loja de componentes da SoaresLab (src/components/loja/botao-brilho.tsx), com as cores da 4Core.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Botão Brilho: botão com um reflexo de luz que atravessa a superfície no hover e no foco,
// estado de carregando com rodinha e estado de pronto com check, sem o botão mudar de largura.
// Se aoClicar devolver uma Promise, o botão entra sozinho em "carregando" e depois em "pronto" (ou volta, se der erro).
// Também dá para controlar o estado de fora. Com href, vira link. Depende de react e motion.

export type EstadoBotaoBrilho = "parado" | "carregando" | "pronto";

export type PropsBotaoBrilho = {
  children: ReactNode;
  aoClicar?: () => void | Promise<unknown>;
  href?: string; // vira link (sem estados de carregando)
  novaAba?: boolean; // abre o link em outra aba (WhatsApp)
  origem?: string; // vai para data-whatsapp-source, para o rastreio saber qual botão foi
  estado?: EstadoBotaoBrilho; // controle de fora (opcional)
  textoCarregando?: ReactNode;
  textoPronto?: ReactNode;
  msPronto?: number; // quanto tempo o "pronto" fica antes de voltar
  variante?: "claro" | "escuro" | "contorno";
  cor?: string; // fundo da variante "claro"
  brilharSozinho?: boolean; // reflexo passa de tempos em tempos, sem hover (chama atenção no botão principal)
  tamanho?: "medio" | "grande";
  desabilitado?: boolean;
  tipo?: "button" | "submit";
  className?: string;
};

const VARIANTES = {
  claro: "bg-[var(--cor)] text-[#0D0F0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_14px_30px_-14px_var(--cor)]",
  escuro: "bg-[#0F0022] text-white border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_30px_-12px_rgba(15,0,34,0.75)]",
  contorno: "border border-[var(--cor)]/60 text-[var(--cor)] bg-transparent",
};

function Rodinha() {
  const reduzido = useReducedMotion() ?? false;
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="size-[1.1em]"
      aria-hidden
      animate={reduzido ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  );
}

export function BotaoBrilho({
  children,
  aoClicar,
  href,
  estado,
  textoCarregando = "Enviando",
  textoPronto = "Pronto",
  msPronto = 1800,
  variante = "claro",
  cor = "#E9DDFF",
  brilharSozinho = false,
  tamanho = "medio",
  desabilitado = false,
  tipo = "button",
  className = "",
  novaAba = false,
  origem,
}: PropsBotaoBrilho) {
  const reduzido = useReducedMotion() ?? false;
  const [interno, setInterno] = useState<EstadoBotaoBrilho>("parado");
  const atual = estado ?? interno;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const clicar = async () => {
    if (atual !== "parado") return;
    const retorno = aoClicar?.();
    if (!(retorno instanceof Promise)) return;
    setInterno("carregando");
    try {
      await retorno;
      setInterno("pronto");
      timer.current = setTimeout(() => setInterno("parado"), msPronto);
    } catch {
      setInterno("parado");
    }
  };

  const classe = `group relative isolate inline-grid select-none place-items-center overflow-hidden rounded-full font-semibold tracking-[-0.005em] transition duration-300 outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--cor)] disabled:cursor-not-allowed disabled:opacity-60 ${
    tamanho === "grande" ? "min-h-14 px-8 text-base" : "min-h-11 px-6 text-[15px]"
  } ${atual === "parado" && !desabilitado ? "hover:-translate-y-0.5 active:translate-y-0" : ""} ${VARIANTES[variante]} ${className}`;

  // as três versões do texto ocupam a mesma célula da grade: o botão fica com a largura da maior
  const camada = (nome: EstadoBotaoBrilho, conteudo: ReactNode) => (
    <motion.span
      key={nome}
      aria-hidden={atual !== nome}
      className="col-start-1 row-start-1 inline-flex items-center gap-2"
      initial={false}
      animate={{ opacity: atual === nome ? 1 : 0, y: reduzido || atual === nome ? 0 : nome === "parado" ? -8 : 8 }}
      transition={{ duration: reduzido ? 0 : 0.22 }}
    >
      {conteudo}
    </motion.span>
  );

  const miolo = (
    <>
      {/* reflexo: faixa inclinada que atravessa o botão no hover, no foco ou sozinha */}
      <motion.span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 -left-1/2 -z-0 w-1/3 -skew-x-[22deg] bg-gradient-to-r from-transparent via-white/55 to-transparent motion-reduce:hidden ${
          brilharSozinho ? "" : "-translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-[520%] group-focus-visible:translate-x-[520%]"
        }`}
        animate={brilharSozinho && !reduzido ? { x: ["-100%", "520%"] } : undefined}
        transition={brilharSozinho ? { duration: 1.1, ease: "easeOut", repeat: Infinity, repeatDelay: 2.6 } : undefined}
      />
      {camada("parado", children)}
      {camada(
        "carregando",
        <>
          <Rodinha />
          {textoCarregando}
        </>,
      )}
      {camada(
        "pronto",
        <>
          <svg viewBox="0 0 16 16" className="size-[1.05em]" aria-hidden>
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {textoPronto}
        </>,
      )}
      <span className="sr-only" role="status">
        <AnimatePresence>{atual === "carregando" ? <span>{textoCarregando}</span> : atual === "pronto" ? <span>{textoPronto}</span> : null}</AnimatePresence>
      </span>
    </>
  );

  const estiloCor = { "--cor": cor } as CSSProperties;

  if (href) {
    return (
      <a
        href={href}
        className={classe}
        style={estiloCor}
        data-whatsapp-source={origem}
        {...(novaAba ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {miolo}
      </a>
    );
  }
  return (
    <button type={tipo} onClick={clicar} disabled={desabilitado} aria-busy={atual === "carregando"} className={classe} style={estiloCor}>
      {miolo}
    </button>
  );
}
