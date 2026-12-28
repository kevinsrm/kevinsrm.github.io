# kevinsrm.github.io

Portfólio pessoal de **Kevin (kevinsrm)** — visual dark neon, cena 3D interativa e dados reais do GitHub.

**Live:** https://kevinsrm.github.io/

## Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Three.js** + **React Three Fiber** + **Drei** — núcleo 3D do hero (shader GLSL, anéis orbitais, partículas, parallax de mouse)
- **Framer Motion** — reveals, contadores, tilt 3D nos cards, transições de layout
- **Tailwind CSS 4** — tema e layout, com fontes self-hosted (Inter, Space Grotesk, JetBrains Mono via Fontsource)
- **GitHub Actions** — build e deploy automáticos para o GitHub Pages a cada push na `main`

## Estrutura

```
src/
├── App.tsx                  # shell, scroll progress, spotlight, MotionConfig
├── components/
│   ├── Hero.tsx             # hero, typewriter, fallback GPU/reduced-motion
│   ├── HeroScene.tsx        # cena R3F/Three.js (lazy-loaded)
│   ├── Navbar.tsx           # nav fixa, seção ativa, menu mobile
│   ├── About.tsx            # bio, terminal, stats animadas
│   ├── Stack.tsx            # marquees de tech + distribuição de linguagens
│   ├── Projects.tsx         # cards com tilt 3D e spotlight
│   ├── Activity.tsx         # heatmap de contribuições com tooltip
│   └── Contact.tsx          # contato, copiar e-mail, footer
├── data/
│   ├── projects.ts          # vitrine curada de repositórios
│   ├── site.ts / site-data.json
└── index.css                # tema, utilitários e keyframes
```

## Desenvolvimento

```bash
npm install
npm run dev      # servidor local
npm run build    # tsc --noEmit && vite build
npm run preview  # serve o dist
```

## Dados do GitHub

`src/data/site-data.json` guarda estatísticas e o calendário de contribuições (últimos 12 meses) usados na página. Para atualizar, regenere o arquivo via API do GitHub (`/users/kevinsrm`, `/users/kevinsrm/repos` e GraphQL `contributionsCollection`) e faça commit.

## Deploy

Push na `main` dispara `.github/workflows/deploy.yml`: instala, compila e publica `dist/` no GitHub Pages via `actions/deploy-pages`.
