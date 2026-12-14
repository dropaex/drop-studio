# Drop Studio — site atualizado

Projeto React + Vite + Tailwind (mesma base de antes, hospedagem na Vercel).

## Rodar / publicar
```
npm install
npm run dev      # teste local
npm run build    # gera a pasta dist
```
Na Vercel nada muda: suba os arquivos no mesmo repositório/projeto.
O formulário continua usando a variável **RESEND_API_KEY** (já cadastrada no painel da Vercel).
O arquivo `.env.local` NÃO vai neste pacote (ele tem chaves secretas) — mantenha o seu.

## Onde editar
- `src/react-app/data/works.ts`  → trabalhos/vídeos (Índice, vitrine da home, fitas). `highlight: true` = destaque (primeiro e maior no Índice)
- `src/react-app/data/products.ts` → projetos à venda no Drop Market (/loja)
- `src/react-app/data/site.ts`   → textos, links e textos da loja (`store`)
- `src/react-app/index.css`      → cores e visual (variáveis no topo do arquivo)
- `public/videos` e `public/posters` → vídeos e capas

## Adicionar um vídeo novo
1. Coloque o .mp4 em `public/videos/` e uma capa em `public/posters/`.
2. Copie um bloco em `works.ts`, troque título/cliente/arquivos.
3. `featured: true` faz o trabalho aparecer na vitrine da página inicial.

## Abertura (fita VHS)
Aparece em toda visita ao site (arquivo `src/react-app/components/VhsIntro.tsx`).
Os tempos de rebobinar/carregar ficam nas constantes `T_REW` e `T_PLAY` no topo do arquivo.

## Cursor
`src/react-app/components/CustomCursor.tsx` (glitch Aranhaverso + botão play / equalizador estilo Spotify).
Só aparece em computador; no celular usa o toque normal.

## Vídeos
Comprima os vídeos antes de subir (o do Katakuri tinha 120 MB; foi para 7 MB em 1280p). O GitHub recusa arquivos acima de 100 MB.

## Drop Market (/loja)
Os projetos ficam em `data/products.ts` (há um modelo comentado no arquivo). Sem produtos, a página mostra "Os primeiros projetos chegam em breve".
Cada produto pode ter `checkoutUrl` (link de pagamento); sem ele o botão leva para a página Contatos.
A faixa de promoção no topo é `store.banner` em `data/site.ts` (vazio = escondida).

## Contatos
A antiga página Contato (formulário) foi removida e Links virou **Contatos** (/contatos). Os endereços /links e /contato redirecionam para ela.
O arquivo `api/contact.ts` foi removido (não há mais formulário); pode apagar a variável RESEND_API_KEY na Vercel.

## Logos e ícone
- `public/logo-drop-vector.svg` = logo original em vetor (hero, abertura e etiqueta da fita).
- `public/favicon.svg`, `favicon.ico` e os PNGs de ícone = estrelinha (ícone da aba do navegador).
- A logo roxa/verde (`logo-drop.webp` e `logo-drop-nav.webp`) continua no cabeçalho, rodapé e página Contatos.

## Animações
O site NÃO desliga mais as animações quando o computador está com "reduzir movimento" (no Windows: Configurações > Acessibilidade > Efeitos visuais > Efeitos de animação). Antes isso escondia o loading e a bolinha da prévia.

## Etapas (página Sobre)
Os 5 vídeos ficam em `public/videos/etapas/` e as capas em `public/posters/etapas/`.
Textos e arquivos de cada etapa: lista `skills` em `src/react-app/data/site.ts`. O visual é `components/SkillsShowcase.tsx`.

## Loja: preços e Hotmart
Em `src/react-app/data/products.ts`, preencha em cada projeto: `price` (Hotmart), `priceDiscord` (opcional, sem taxas) e `hotmartUrl`.
Enquanto o link da Hotmart estiver vazio, o botão aparece como "Hotmart — link em breve". O botão do Discord abre o seu perfil (PV) e já funciona.

## Vídeos em 1080p
Cada trabalho tem duas versões: a leve (`public/videos/NOME.mp4`, toca ao passar o mouse e na vitrine) e a HD 1080p (`public/videos/hd/NOME.mp4`), usada na janela de prévia e na loja.
Em `data/works.ts` o campo `videoHD` aponta para a versão HD; em `data/products.ts` o vídeo do produto já é a HD.

## Destaque e preços da loja
`highlight: true` em `data/products.ts` deixa o produto em destaque (primeiro e maior). Hoje: Marineford.
Preços atuais: Marineford R$ 70, Katakuri R$ 65, Loki x Imu R$ 60, Saitama R$ 60, Biblomania R$ 50.
