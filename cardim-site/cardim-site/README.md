# Site institucional — Cardim Comunicação Visual

Site de uma página em HTML, CSS e JavaScript puros (sem dependências, sem build).

```
cardim-site/
  index.html          ← estrutura e textos
  css/styles.css      ← visual (cores no topo, em :root)
  js/config.js        ← WhatsApp, Instagram, e-mail, horário, região
  js/main.js          ← menu, link do WhatsApp, ampliação de fotos
  public/fonts/       ← Space Grotesk e Inter (locais)
  public/images/      ← logo, retratos (PB) e portfólio otimizados (WebP)
  public/favicon.png
  robots.txt, sitemap.xml ← para o Google (já apontam para o domínio)
```

## Ver no computador

Na pasta `cardim-site`, rode um servidor local:

```
python -m http.server 8000
```

e abra `http://localhost:8000`. (Abrir o `index.html` com dois cliques também funciona.)

## Editar

- **Contatos:** só em `js/config.js` (WhatsApp, Instagram, e-mail, horário, região). Campo vazio (`""`) some do site automaticamente.
- **Textos:** direto no `index.html`; cada seção tem um comentário `<!-- ===== -->` com o nome.
- **Cores:** variáveis no começo de `css/styles.css` (`--brand-orange` etc.).
- **Trocar uma foto:** salve a nova imagem em `public/images/...` e altere o `src`/`srcset` correspondente no `index.html`. Prefira WebP com até ~1200 px de largura.

## Publicar

1. O bloqueio de indexação da prévia (`noindex`) já foi removido nesta versão final.
2. Envie **a pasta inteira** (index.html + css + js + public) para a hospedagem, mantendo a estrutura.

**Descobrir onde o domínio está hoje:** entre em registro.br → domínio `cardimcomunicacaovisual.com.br` → DNS. Se os servidores/registros apontam para Vercel, Netlify, Hostinger etc., é lá que o site atual está; basta substituir os arquivos.

**Vercel (gratuito no plano Hobby, para uso pessoal/não comercial — confira os termos do plano):**
- Pelo site: vercel.com → *Add New → Project* → importe um repositório do GitHub com esta pasta (sem configuração de build: "Other", output = raiz).
- Ou pelo terminal: `npx vercel` dentro da pasta e depois `npx vercel --prod`.
- Em *Settings → Domains*, adicione `cardimcomunicacaovisual.com.br` e copie no registro.br os registros DNS que a Vercel indicar.

**Hospedagem com cPanel/FTP:** envie o conteúdo para `public_html/`.

## Testes realizados (14/12/2026, refinamento v3.0)

- Desktop 1440/1280, tablet 1024/768, mobile 390/360 e zoom ~200%: sem rolagem horizontal, sem erros no console, todos os arquivos carregam.
- 31 testes de interação e conteúdo: link "pular para o conteúdo", âncoras, um único H1 e títulos sem saltos, menu mobile (abre/fecha, Esc devolve o foco, fecha ao clicar fora ou num link), ampliação de fotos (clique e teclado, Esc, clique fora, foco devolvido), seção atual marcada no menu, 5 links de WhatsApp com 3 mensagens conforme o contexto, dados estruturados (LocalBusiness), barra de WhatsApp no celular (some na abertura, no contato e no rodapé; não aparece no desktop), movimento reduzido.
- axe-core (WCAG 2.1 AA + boas práticas): 0 violações em desktop e mobile.
- Lighthouse mobile: Desempenho 99, Acessibilidade 100, Boas práticas 100, LCP 2,2 s, CLS 0. Desktop: 100/100/100, LCP 0,4 s.
- SEO: 66 na prévia (só pelo `noindex`); 100 testado numa cópia sem o `noindex`.

## Pendências antes de publicar

| Item | Situação |
|---|---|
| Projetos | Confirmar autorização de uso das 6 fotos e, se quiser, local e ano de cada projeto (há um campo pronto, comentado no `index.html`). Imagens marcadas como “referência” (ALLTAK, Espanholitos) ficaram de fora. |
| Retrato recortado | Recorte automático do fundo; para produção, um recorte profissional do arquivo original fica ainda mais preciso nos cachos. |
| Textos | Ronierisson revisar a mensagem em 1ª pessoa — principalmente “A empresa leva o meu nome porque eu respondo por cada trabalho que ela entrega” —, o texto do Método e o parágrafo da Visão de futuro. |
| Instagram / e-mail | Preencher em `js/config.js` (hoje ocultos). |
| Logo vetorial | Protótipo usa recortes dos JPGs; trocar por SVG oficial quando houver. |
| CNPJ | Não exibido (não informado para publicação). |
