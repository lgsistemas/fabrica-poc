import { describe, expect, it } from "vitest";
import { TOTAL_MAX_CENTAVOS, VALOR_MAX_CENTAVOS, formatarBRL, paraCentavos, somaCentavos, validarEntrada } from "../src/validacao";

const ok = { nome: "Netflix", valor: "39,90", dia: "10" };

describe("validarEntrada", () => {
  it("aceita entrada válida e normaliza", () => {
    expect(validarEntrada({ nome: "  Netflix ", valor: "39,90", dia: "10" })).toEqual({
      ok: true,
      assinatura: { nome: "Netflix", valorMensal: 39.9, vencimentoDia: 10 },
    });
  });
  it("rejeita nome vazio ou longo", () => {
    expect(validarEntrada({ ...ok, nome: "  " }).ok).toBe(false);
    expect(validarEntrada({ ...ok, nome: "x".repeat(61) }).ok).toBe(false);
  });
  it.each(["", "abc", "-5", "0", "1e3", "10,999", "Infinity"])("rejeita valor %j", (valor) => {
    expect(validarEntrada({ ...ok, valor }).ok).toBe(false);
  });
  it.each(["", "0", "32", "1.5", "-1", "abc"])("rejeita dia %j", (dia) => {
    expect(validarEntrada({ ...ok, dia }).ok).toBe(false);
  });
  it("mantém HTML como texto (sem sanitizar; render usa textContent)", () => {
    const r = validarEntrada({ ...ok, nome: "<img src=x onerror=alert(1)>" });
    expect(r.ok && r.assinatura.nome).toBe("<img src=x onerror=alert(1)>");
  });
});

describe("formatarBRL", () => {
  it("formata em reais", () => {
    expect(formatarBRL(1234.5).replace(/\s/g, " ")).toBe("R$ 1.234,50");
  });
});

describe("tetos e precisão", () => {
  it("aceita exatamente o teto por valor", () => {
    expect(validarEntrada({ ...ok, valor: "100000,00" }).ok).toBe(true);
    expect(VALOR_MAX_CENTAVOS).toBe(10_000_000);
  });
  it("rejeita um centavo acima do teto", () => {
    expect(validarEntrada({ ...ok, valor: "100000,01" }).ok).toBe(false);
  });
  it("rejeita valores que perderiam precisão", () => {
    expect(validarEntrada({ ...ok, valor: "9007199254740992,01" }).ok).toBe(false);
    expect(paraCentavos("9007199254740992.01")).toBeNull();
    expect(paraCentavos("19.9")).toBe(1990);
  });
  it("aceita total exatamente no limite e rejeita soma acima", () => {
    const totalMenosUm = (TOTAL_MAX_CENTAVOS - 100) / 100;
    expect(validarEntrada({ ...ok, valor: "1,00" }, totalMenosUm).ok).toBe(true);
    expect(validarEntrada({ ...ok, valor: "1,01" }, totalMenosUm).ok).toBe(false);
  });
  it("soma em centavos sem erro de ponto flutuante", () => {
    expect(somaCentavos([0.1, 0.2])).toBe(30);
  });
});
