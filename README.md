# Serralheria Joseph — site de teste

Landing page em Next.js exportada como arquivos estáticos (`out/`). Sem painel, sem banco, sem login. Criada a partir do template `servicos-01`.

## Antes de publicar de verdade (TODO)

- Telefone/WhatsApp real: `phoneDisplay`, `phoneE164` e `phoneTel` em `lib/site.ts` (hoje é um número fictício).
- Domínio: `NEXT_PUBLIC_SITE_URL` no `.env` (copie de `.env.example`) e e-mail em `lib/site.ts`.
- Imagens: as de `public/fotos/` são ilustrativas (4 do banco Freepik, 4 geradas por IA). Trocar por fotos reais do cliente. As do Freepik exigem atribuição na licença gratuita. Originais em `_originais/` (não vão para o site).

## Como trocar o conteúdo

1. Textos, serviços, galeria, FAQ, áreas e SEO: `lib/site.ts`.
2. Textos fixos: `components/Hero.tsx`, `Highlights.tsx`, `Areas.tsx`, `LocalSeo.tsx`, `Gallery.tsx`, `FinalCta.tsx`, `Footer.tsx`, `Process.tsx`, `Differentiators.tsx`.
3. Cores: variáveis no início de `app/globals.css` (`--navy` = preto, `--orange` = amarelo).
4. Logos: `public/logos/` (versão clara `logo-horizontal-claro.png` para fundo escuro).
5. Hero: `public/fotos/hero.webp` (desktop) e `hero-mobile.webp` (recorte vertical).

## Gerar e publicar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/
```

Publicação: enviar o conteúdo de `out/` para a pasta do domínio na hospedagem compartilhada (Hostinger), por SFTP/FTP. Não precisa de Node no servidor.
