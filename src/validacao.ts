import type { Assinatura } from "./assinaturas";

export type EntradaBruta = { nome: string; valor: string; dia: string };
export type Resultado =
  | { ok: true; assinatura: Omit<Assinatura, "id"> }
  | { ok: false; erros: { nome?: string; valor?: string; dia?: string } };

const NOME_MAX = 60;
// Tetos de negócio (em centavos): evitam perda de precisão de ponto flutuante.
export const VALOR_MAX_CENTAVOS = 100_000_00; // R$ 100.000,00 por assinatura
export const TOTAL_MAX_CENTAVOS = 1_000_000_00; // R$ 1.000.000,00 no total

/** Converte "19.90" em 1990 sem passar por ponto flutuante; null se inválido ou inseguro. */
export function paraCentavos(texto: string): number | null {
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(texto);
  if (!m) return null;
  const centavos = Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0") || "0");
  return Number.isSafeInteger(centavos) ? centavos : null;
}

export function somaCentavos(valores: number[]): number {
  return valores.reduce((soma, v) => soma + Math.round(v * 100), 0);
}

export function validarEntrada(entrada: EntradaBruta, totalAtual = 0): Resultado {
  const erros: { nome?: string; valor?: string; dia?: string } = {};
  const nome = entrada.nome.trim();
  if (nome.length === 0) erros.nome = "Informe o nome.";
  else if (nome.length > NOME_MAX) erros.nome = `Nome deve ter até ${NOME_MAX} caracteres.`;

  const centavos = paraCentavos(entrada.valor.trim().replace(",", "."));
  if (centavos === null) erros.valor = "Valor inválido (ex.: 29,90).";
  else if (centavos <= 0) erros.valor = "Valor deve ser maior que zero.";
  else if (centavos > VALOR_MAX_CENTAVOS) erros.valor = `Valor máximo: ${formatarBRL(VALOR_MAX_CENTAVOS / 100)}.`;
  else if (Math.round(totalAtual * 100) + centavos > TOTAL_MAX_CENTAVOS)
    erros.valor = `O total mensal não pode passar de ${formatarBRL(TOTAL_MAX_CENTAVOS / 100)}.`;

  const textoDia = entrada.dia.trim();
  const dia = /^\d{1,2}$/.test(textoDia) ? Number(textoDia) : NaN;
  if (!Number.isInteger(dia) || dia < 1 || dia > 31) erros.dia = "Dia deve ser de 1 a 31.";

  if (erros.nome || erros.valor || erros.dia || centavos === null) return { ok: false, erros };
  return { ok: true, assinatura: { nome, valorMensal: centavos / 100, vencimentoDia: dia } };
}

export function formatarBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
