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
  const hoje = new Date(2026, 11, 10);

  it("mostra o total mensal calculado com totalMensal", () => {
    expect(montarResumo(assinaturasExemplo, hoje).total).toBe("Total mensal: R$ 171,69");
  });

  it("destaca somente as assinaturas que vencem nos próximos 7 dias", () => {
    const itens = montarResumo(assinaturasExemplo, hoje).itens;
    expect(itens.map((i) => i.destaque)).toEqual([false, true, false, false]);
  });

  it.each([new Date(2026, 11, 5, 0, 30), new Date(2026, 11, 5, 23, 30)])(
    "destaca o vencimento do dia local perto da meia-noite (%s)",
    (data) => {
      const itens = montarResumo(assinaturasExemplo, data, 0).itens;
      expect(itens.map((item) => item.destaque)).toEqual([true, false, false, false]);
    },
  );

  it("avalia separadamente assinaturas com o mesmo ID", () => {
    const lista = [
      { id: "1", nome: "Spotify", valorMensal: 21.9, vencimentoDia: 12 },
      { id: "1", nome: "Netflix", valorMensal: 39.9, vencimentoDia: 5 },
    ];

    const itens = montarResumo(lista, hoje).itens;
    expect(itens.map((item) => item.destaque)).toEqual([true, false]);
  });
});

describe("fuso horário dos testes", () => {
  it("roda em fuso diferente de UTC para pegar regressões perto da meia-noite", () => {
    expect(new Date(2026, 11, 5, 23, 30).getTimezoneOffset()).not.toBe(0);
  });
});
