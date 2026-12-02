"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { WHATSAPP_URL } from "@/data/site";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

type Linha = {
  /** Palavras da linha; alternam entre preenchida (branca) e contornada. */
  itens: string[];
  tam: "sm" | "md" | "xl";
  /** Quantas vezes o conjunto se repete em cada grupo — o grupo precisa ser mais largo que a tela. */
  rep: number;
  /** Duração do loop horizontal contínuo (s) — maior = mais lento. */
  dur: number;
  /** Duração em telas em pé, onde as letras são menores e o loop ficaria rápido demais. */
  durVertical?: number;
  /** Sentido do loop contínuo. */
  dir: "esq" | "dir";
  /** Deslocamento extra ligado à rolagem (xPercent) — velocidades diferentes = profundidade. */
  scroll: number;
  /** Entrada escalonada (ms). */
  delay: number;
  /**
   * Em que telas a linha aparece (sem valor = todas). Em telas em pé (celular e tablet na vertical)
   * "Tráfego pago" vira duas linhas grandes — TRÁFEGO e PAGO — em vez de uma faixa fina.
   */
  tela?: "larga" | "vertical";
  /** Começa pela palavra contornada (forma um xadrez com a linha de cima). */
  inverte?: boolean;
};

const LINHAS: Linha[] = [
  { itens: ["Meta Ads", "Google Ads", "Estratégia"], tam: "sm", rep: 3, dur: 70, durVertical: 130, dir: "esq", scroll: -9, delay: 250 },
  { itens: ["Tráfego pago"], tam: "xl", rep: 2, dur: 90, dir: "dir", scroll: 6, delay: 390, tela: "larga" },
  { itens: ["Tráfego"], tam: "xl", rep: 2, dur: 60, dir: "dir", scroll: 8, delay: 390, tela: "vertical" },
  { itens: ["Pago"], tam: "xl", rep: 4, dur: 66, dir: "esq", scroll: -10, delay: 470, tela: "vertical", inverte: true },
  { itens: ["Google Ads", "Estratégia", "Meta Ads"], tam: "md", rep: 3, dur: 55, durVertical: 105, dir: "esq", scroll: -14, delay: 530 },
];

function Grupo({ itens, rep, inverte }: Pick<Linha, "itens" | "rep" | "inverte">) {
  // Repete o conjunto para a faixa ser sempre mais larga que a tela (loop sem emenda).
  const seq = Array.from({ length: rep }, () => itens).flat();
  const desloca = inverte ? 1 : 0;
  return (
    <span className="kt-group">
      {seq.map((t, i) => (
        <span key={i} className="kt-item">
          <span className={(i + desloca) % 2 === 0 ? "kt-fill" : "kt-outline"}>{t}</span>
          <span className="kt-sep">•</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Home — composição tipográfica cinematográfica: linhas de texto atravessando a tela,
 * alternando letras preenchidas e contornadas, com destaque para TRÁFEGO PAGO.
 * Dois movimentos independentes (sem conflito de transform):
 *  - .kt-track: loop horizontal contínuo em CSS puro (keyframes), velocidades diferentes por linha;
 *  - .kt-shift: deslocamento ligado à rolagem via GSAP ScrollTrigger (scrub), também por linha.
 * As faixas em movimento são decorativas (aria-hidden); o texto real fica no H1, no apoio e no CTA.
 * prefers-reduced-motion: composição estática.
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const scroll = { trigger: root, start: "top top", end: "bottom top", scrub: 0.8 };
      root.querySelectorAll<HTMLElement>(".kt-shift").forEach((el) => {
        gsap.to(el, { xPercent: Number(el.dataset.scroll), ease: "none", scrollTrigger: scroll });
      });
      gsap.to(".kt-rule i", { scaleX: 1, ease: "none", scrollTrigger: scroll });
      gsap.to(".kt-foot-in", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...scroll, start: "20% top" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" data-screen-label="Home" className="kt" ref={rootRef}>
      <div className="kt-glow" aria-hidden="true" />

      <h1 className="kt-kicker ap-in ap-up" style={{ animationDelay: "150ms" }}>
        <i aria-hidden="true" />
        {/* Em telas em pé o separador central vira quebra de linha (o texto do H1 não muda). */}
        <span>
          Gestão de tráfego pago<span className="kt-k-sep"> · </span>
          <span className="kt-k-2">Meta Ads · Google Ads</span>
        </span>
      </h1>

      <div className="kt-lines" aria-hidden="true">
        {LINHAS.map((l, i) => (
          <div
            key={i}
            className={`kt-line kt-${l.tam}${l.tela ? ` kt-tela-${l.tela}` : ""} ap-in ${l.dir === "esq" ? "kt-from-r" : "kt-from-l"}`}
            style={{ animationDelay: `${l.delay}ms` }}
          >
            <div className="kt-shift" data-scroll={l.scroll}>
              <div
                className={`kt-track kt-${l.dir}`}
                style={
                  {
                    "--kt-dur": `${l.dur}s`,
                    ...(l.durVertical ? { "--kt-dur-v": `${l.durVertical}s` } : {}),
                  } as CSSProperties
                }
              >
                <Grupo itens={l.itens} rep={l.rep} inverte={l.inverte} />
                <Grupo itens={l.itens} rep={l.rep} inverte={l.inverte} />
              </div>
            </div>
          </div>
        ))}
        <span className="kt-rule">
          <i />
        </span>
      </div>

      {/* ap-in (entrada em CSS) no wrapper; GSAP (rolagem) no filho — transforms separados. */}
      <div className="kt-foot ap-in ap-up" style={{ animationDelay: "750ms" }}>
        <div className="kt-foot-in">
        <p className="kt-sub">
          Estratégias de anúncios para atrair clientes e gerar oportunidades para o seu negócio.
        </p>
        <a className="kt-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Agende sua reunião
          <span aria-hidden="true">→</span>
        </a>
        </div>
      </div>
    </section>
  );
}
