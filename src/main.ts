import { totalMensal, vencendoEm, type Assinatura } from "./assinaturas";

export const assinaturasExemplo: Assinatura[] = [
  { id: "1", nome: "Netflix", valorMensal: 39.9, vencimentoDia: 5 },
  { id: "2", nome: "Spotify", valorMensal: 21.9, vencimentoDia: 12 },
  { id: "3", nome: "Academia", valorMensal: 99.9, vencimentoDia: 20 },
  { id: "4", nome: "Armazenamento na nuvem", valorMensal: 9.99, vencimentoDia: 28 },
];

export function formatarReais(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

export function montarLista(lista: Assinatura[]): string[] {
  return lista.map(
    (a) => `${a.nome} — ${formatarReais(a.valorMensal)} — vence dia ${a.vencimentoDia}`,
  );
}

export type ItemLista = { texto: string; destaque: boolean };

export type Resumo = { total: string; itens: ItemLista[] };

export function montarResumo(lista: Assinatura[], hoje: Date, dias = 7): Resumo {
  const dataLocalEmUTC = new Date(Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()));
  const vencendo = new Set(vencendoEm(lista, dataLocalEmUTC, dias));
  const textos = montarLista(lista);
  return {
    total: `Total mensal: ${formatarReais(totalMensal(lista))}`,
    itens: lista.map((a, i) => ({ texto: textos[i], destaque: vencendo.has(a) })),
  };
}

if (typeof document !== "undefined") {
  const app = document.getElementById("app");
  if (app) {
    const resumo = montarResumo(assinaturasExemplo, new Date());
    const titulo = document.createElement("h1");
    titulo.textContent = "Minhas assinaturas";
    const total = document.createElement("p");
    total.textContent = resumo.total;
    const ul = document.createElement("ul");
    for (const item of resumo.itens) {
      const li = document.createElement("li");
      li.textContent = item.texto;
      if (item.destaque) {
        li.style.fontWeight = "bold";
        li.style.backgroundColor = "#fff3cd";
      }
      ul.appendChild(li);
    }
    app.replaceChildren(titulo, total, ul);
  }
}
