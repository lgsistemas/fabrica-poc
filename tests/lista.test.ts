import { describe, it, expect } from "vitest";
import { assinaturasExemplo, formatarReais, montarLista, montarResumo } from "../src/main";

describe("montarLista", () => {
  it("formata valor em reais com vírgula", () => {
    expect(formatarReais(39.9)).toBe("R$ 39,90");
  });

  it("monta uma linha por assinatura com nome, valor e dia de vencimento", () => {
    expect(
      montarLista([{ id: "1", nome: "Netflix", valorMensal: 39.9, vencimentoDia: 5 }]),
    ).toEqual(["Netflix — R$ 39,90 — vence dia 5"]);
  });

  it("as assinaturas de exemplo geram 4 linhas", () => {
    expect(montarLista(assinaturasExemplo)).toHaveLength(4);
  });
});

describe("montarResumo", () => {
  const hoje = new Date("2026-12-10T00:00:00Z");

  it("mostra o total mensal calculado com totalMensal", () => {
    expect(montarResumo(assinaturasExemplo, hoje).total).toBe("Total mensal: R$ 171,69");
  });

  it("destaca somente as assinaturas que vencem nos próximos 7 dias", () => {
    const itens = montarResumo(assinaturasExemplo, hoje).itens;
    expect(itens.map((i) => i.destaque)).toEqual([false, true, false, false]);
  });
});
