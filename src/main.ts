import { totalMensal, type Assinatura } from "./assinaturas";
import { formatarBRL, validarEntrada } from "./validacao";

const assinaturas: Assinatura[] = [];
let proximoId = 1;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  texto?: string,
  attrs: Record<string, string> = {},
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (texto !== undefined) e.textContent = texto;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}

function campo(rotulo: string, id: string, attrs: Record<string, string>) {
  const wrap = el("div");
  const label = el("label", rotulo, { for: id });
  const input = el("input", undefined, { id, name: id, ...attrs });
  const erro = el("span", "", { id: `${id}-erro`, role: "alert" });
  erro.style.color = "#b00020";
  input.setAttribute("aria-describedby", erro.id);
  wrap.append(label, " ", input, " ", erro);
  return { wrap, input, erro };
}

function montar(app: HTMLElement) {
  const titulo = el("h1", "Assinaturas");
  const form = el("form", undefined, { novalidate: "" });
  const nome = campo("Nome", "nome", { type: "text", maxlength: "60", required: "" });
  const valor = campo("Valor mensal (R$)", "valor", { type: "text", inputmode: "decimal", required: "" });
  const dia = campo("Dia do vencimento", "dia", { type: "number", min: "1", max: "31", required: "" });
  const botao = el("button", "Adicionar", { type: "submit" });
  form.append(nome.wrap, valor.wrap, dia.wrap, botao);

  const lista = el("ul", undefined, { "aria-label": "Lista de assinaturas" });
  const vazio = el("p", "Nenhuma assinatura cadastrada.");
  const total = el("p", undefined, { "aria-live": "polite" });

  function renderizar() {
    lista.replaceChildren(
      ...assinaturas.map((a) => {
        const li = el("li", `${a.nome} — ${formatarBRL(a.valorMensal)} (vence dia ${a.vencimentoDia}) `);
        const rem = el("button", "Remover", { type: "button", "aria-label": `Remover ${a.nome}` });
        rem.addEventListener("click", () => {
          assinaturas.splice(assinaturas.findIndex((x) => x.id === a.id), 1);
          renderizar();
        });
        li.append(rem);
        return li;
      }),
    );
    vazio.hidden = assinaturas.length > 0;
    try {
      total.textContent = `Total mensal: ${formatarBRL(totalMensal(assinaturas))}`;
    } catch {
      total.textContent = "Não foi possível calcular o total.";
    }
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const r = validarEntrada({ nome: nome.input.value, valor: valor.input.value, dia: dia.input.value }, totalMensal(assinaturas));
    nome.erro.textContent = r.ok ? "" : (r.erros.nome ?? "");
    valor.erro.textContent = r.ok ? "" : (r.erros.valor ?? "");
    dia.erro.textContent = r.ok ? "" : (r.erros.dia ?? "");
    if (!r.ok) return;
    assinaturas.push({ id: String(proximoId++), ...r.assinatura });
    form.reset();
    nome.input.focus();
    renderizar();
  });

  app.replaceChildren(titulo, form, vazio, lista, total);
  renderizar();
}

const app = document.getElementById("app");
if (app) montar(app);
