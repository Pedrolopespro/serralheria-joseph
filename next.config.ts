import type { NextConfig } from "next";

/**
 * TEMPLATE — versão só do site público, sem banco de dados nem painel
 * administrativo. Por isso volta a ser export estático: dá pra hospedar com
 * só um nginx servindo arquivos, sem precisar rodar um processo Node na VPS.
 *
 * As variáveis NEXT_PUBLIC_* (tags de rastreio) são lidas em build time —
 * configure o .env ANTES de rodar `npm run build` pra cada cliente.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
