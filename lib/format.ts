// Formatação de datas e números para a tela, em português do Brasil.
// Roda no build (Server Components): o resultado vira texto no HTML.

// "2026-12-01" → "1º/12/2026". O dia 1 leva o ordinal, como se escreve datas em português.
export function formatShortDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  const dayLabel = day === "01" ? "1º" : String(Number(day));
  return `${dayLabel}/${month}/${year}`;
}

// 1644417 → "1.644.417". Intl.NumberFormat põe o ponto de milhar do português.
const integerFormatter = new Intl.NumberFormat("pt-BR");
export function formatInteger(value: number) {
  return integerFormatter.format(value);
}

// "a, b e c": junta nomes numa frase.
export function joinWithAnd(items: string[]) {
  if (items.length <= 1) {
    return items.join("");
  }
  return `${items.slice(0, -1).join(", ")} e ${items.at(-1)}`;
}
