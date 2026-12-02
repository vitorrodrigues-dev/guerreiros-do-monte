#!/usr/bin/env sh
# Contagens no out/ de um build (etapa final). Só números: nunca imprime href nem o número
# de WhatsApp. Uso, a partir da raiz do projeto:  sh design-ref/count-build.sh
count() { grep -o "$1" "$2" | wc -l | tr -d ' '; }

printf "%-12s %4s %4s %6s %9s %10s %9s %8s  %s\n" página h1 h2 A_CONF wa.me/55 wa.me/?text fictício picture robots
for page in index sobre historia galeria participe fontes privacidade; do
  file="out/$page.html"
  robots=$(grep -o '<meta name="robots" content="[^"]*"' "$file" | sed 's/.*content="//; s/"$//' | head -1)
  printf "%-12s %4s %4s %6s %9s %10s %9s %8s  %s\n" "$page" \
    "$(count '<h1' "$file")" "$(count '<h2' "$file")" "$(count 'A CONFIRMAR' "$file")" \
    "$(count 'wa.me/55' "$file")" "$(count 'wa.me/?text' "$file")" "$(count '5533900000000' "$file")" \
    "$(count '<picture' "$file")" "$robots"
done
echo "arquivos em out/_next/static com \"ZodError\": $(grep -rl 'ZodError' out/_next/static | wc -l | tr -d ' ')"
echo "fotos em out/galeria: $(ls out/galeria/*.avif out/galeria/*.webp 2>/dev/null | wc -l | tr -d ' ')"
