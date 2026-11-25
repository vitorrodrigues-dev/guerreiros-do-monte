import { siteConfig } from "@/lib/site-config";

// Texto que já chega digitado na conversa. Não afirma nenhum fato sobre o clube.
const whatsappMessage =
  "Olá! Vim pelo site do Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro, e gostaria de mais informações.";

// Dois tamanhos do botão: "large" no hero (56px de altura), "extra-large" na chamada final (60px).
const sizeClassNames = {
  large: "min-h-14 px-7.5 text-lg",
  "extra-large": "min-h-15 px-8.5 text-xl",
} as const;

type WhatsappLinkProps = {
  size: keyof typeof sizeClassNames;
};

// Server Component: vira HTML pronto no build. Não tem estado nem evento, então não precisa de 'use client'.
// É um <a> com cara de botão porque leva para outro lugar (wa.me), não executa uma ação na página.
export function WhatsappLink({ size }: WhatsappLinkProps) {
  // Sem número válido (ausente ou fora do formato), não renderiza nada.
  // Este return antecipado é o que impede um link wa.me/undefined ou wa.me/null:
  // o href só é montado nas linhas abaixo dele.
  if (siteConfig.whatsappNumber === null) {
    return null;
  }

  // encodeURIComponent troca acentos, espaços e vírgulas por códigos %XX, que a URL aceita.
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={whatsappUrl}
      className={`inline-flex items-center justify-center rounded-xl bg-cta font-bold text-cta-foreground transition-transform duration-200 motion-safe:hover:-translate-y-0.5 ${sizeClassNames[size]}`}
    >
      Quero participar
      {/* Quem usa leitor de tela fica sabendo que o link abre o WhatsApp.
          O nome acessível começa pelo texto visível (critério 2.5.3 do WCAG). */}
      <span className="sr-only"> pelo WhatsApp</span>
    </a>
  );
}
