// Força um fuso diferente de UTC nos testes, para que o CI (que roda em UTC)
// também detecte regressões de data local perto da meia-noite.
export default function setup(): void {
  const env = (globalThis as unknown as { process: { env: Record<string, string> } }).process.env;
  env.TZ = "America/Sao_Paulo";
}
