import { SOCIAL_LINKS } from "@/data/site";

/** Ícones de marca simples (traço próprio, 24×24), em linha com o resto do site. */
const ICONES: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8h3.2z"
      />
    </svg>
  ),
};

/** Ícones pequenos e clicáveis para os perfis da marca (abrem em outra aba). */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <nav className={`social ${className}`.trim()} aria-label="Redes sociais">
      {SOCIAL_LINKS.map((s) => (
        <a key={s.nome} href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`${s.nome} da Biel Strategy`} title={s.nome}>
          {ICONES[s.nome]}
        </a>
      ))}
    </nav>
  );
}
