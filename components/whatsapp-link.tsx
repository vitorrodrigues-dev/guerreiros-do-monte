import { siteConfig } from "@/lib/site-config";

// Texto que já chega digitado na conversa. Não afirma nenhum fato sobre o clube.
const whatsappMessage =
  "Olá! Vim pelo site do Clube de Desbravadores Guerreiros do Monte, de Machado Mineiro, e gostaria de mais informações.";

// Server Component: vira HTML pronto no build. Não tem estado nem evento, então não precisa de 'use client'.
// É um <a> com cara de botão porque leva para outro lugar (wa.me), não executa uma ação na página.
export function WhatsappLink() {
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
      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cta px-6 font-semibold text-cta-foreground transition-transform duration-200 motion-safe:hover:-translate-y-0.5"
    >
      Falar no WhatsApp
    </a>
  );
}
