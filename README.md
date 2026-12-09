# Portfólio — Guilherme Canina

Meu portfólio, no ar em **[guinino.dev.br](https://guinino.dev.br)**. O mesmo conteúdo aparece de dois jeitos:

- **Página inicial:** direta, pra ler rápido: projetos, experiência, credenciais e contato.
- **[navi](https://guinino.dev.br/navi/):** o portfólio dentro de um sistema operacional antigo, com janelas que dá pra arrastar, terminal, menu iniciar, botão direito na área de trabalho e proteção de tela.

![Página inicial do portfólio, com o nome, um resumo e um monitor antigo desenhado](.github/readme/inicial.webp)

![O navi: área de trabalho com ícones e as janelas sobre.txt, projetos e credenciais abertas](.github/readme/navi.webp)

## Feito com

- [Astro](https://astro.build) para gerar as páginas estáticas
- React só no navi, como uma ilha (`client:load`)
- TypeScript
- CSS escrito à mão, sem framework
- GitHub Actions e GitHub Pages para publicar

A página inicial não carrega JavaScript nenhum; o React só é baixado quando alguém entra no navi. Na última medição do PageSpeed (dezembro de 2026), o site tirou 100 nas quatro categorias, no celular e no computador.

As visitas são contadas pelo [GoatCounter](https://www.goatcounter.com), que não usa cookies nem guarda dados pessoais.

## Como rodar

Precisa do Node 24, o mesmo do deploy.

```sh
cd novo-site
npm ci
npm run dev
```

O site abre em `http://localhost:4321`. `npm run build` gera a versão final em `novo-site/dist/`.

## Estrutura

```text
novo-site/
├── src/
│   ├── conteudo.ts          todo o texto do site: projetos, trabalho, stack, contato...
│   ├── contador.ts          eventos do contador de visitas
│   ├── pages/               index (página inicial), navi e 404
│   ├── layouts/Base.astro   metatags, Open Graph e dados estruturados
│   ├── components/
│   │   ├── Monitor.astro        o monitor desenhado da página inicial
│   │   ├── Desktop.tsx          área de trabalho do navi: ícones, janelas, barra e menus
│   │   ├── Janela.tsx           janela que arrasta, minimiza e fecha
│   │   ├── Terminal.tsx         terminal com help, ls, cat, abrir, neofetch e outros
│   │   ├── MenuDeContexto.tsx   menu do botão direito
│   │   └── Boot, ProtecaoDeTela, PapelDeParede, Icones
│   └── styles/              inicial.css e navi.css
├── public/                  imagens, currículo em PDF, CNAME, robots e sitemap
└── scripts/gerar-og.mjs     gera a imagem de compartilhamento (npm run og)
```

Os textos ficam todos em `conteudo.ts`. As duas versões do site leem de lá, então mudar um projeto nesse arquivo muda nos dois lugares.

## Deploy

Cada push na `master` roda o [`deploy.yml`](.github/workflows/deploy.yml): instala as dependências, gera o site e publica no GitHub Pages.
