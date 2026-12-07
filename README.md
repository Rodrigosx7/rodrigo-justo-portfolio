# Portfólio — Rodrigo Justo

Portfólio 3D cinematográfico e bilíngue (PT/EN): uma única cena WebGL fixa atrás do site, com esfera líquida em shader próprio, partículas, imagens sincronizadas ao DOM, scroll coreografado e transições entre páginas.

**Stack:** Next.js 16 (App Router) · TypeScript · React Three Fiber · GLSL · GSAP (ScrollTrigger + SplitText) · Lenis · Tailwind CSS 4 · next-intl · Resend

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Nome, bio, manifesto, números, estudos, ferramentas, projetos, redes | `src/content/site.ts` |
| Textos da interface (menu, botões, formulário) | `src/messages/pt.json` e `src/messages/en.json` |
| Cores e fontes | `src/app/globals.css` (`@theme`) e `src/app/[locale]/layout.tsx` |
| Posição/cor da esfera em cada seção | `src/components/experience/OrbDirector.tsx` |

Tudo que está entre `[colchetes]` é placeholder. No manifesto, palavras entre `*asteriscos*` ganham destaque em itálico com gradiente.

## Imagens

Sem imagens, o site gera arte procedural (shader no desktop, gradiente em CSS no mobile). Para colocar as suas, salve em `public/images/` e aponte no `site.ts`:

- **Retrato** → `public/images/portrait.jpg` (4:5, mínimo 1600px de altura) e descomente `portrait` em `profile`.
- **Capa de projeto** → `public/images/project-<slug>.jpg` (16:10, 2400×1500) e preencha `image` no projeto.
- **Compartilhamento (Open Graph)** → já é gerado em código (`src/app/[locale]/opengraph-image.tsx`). Para usar uma imagem própria, apague esse arquivo e salve `src/app/[locale]/opengraph-image.jpg` (1200×630).

Prompts sugeridos (em inglês, funcionam melhor nas ferramentas de imagem):

**Retrato** (recomendo foto real; use isto só para estilizar uma foto sua como referência)
```
Cinematic studio portrait of the person in the reference photo, chest-up, looking slightly off-camera, black t-shirt, single dramatic rim light from the left in cool cyan and a soft magenta fill from the right, deep black background with subtle volumetric haze, shallow depth of field, 85mm lens, film grain, high contrast, editorial magazine style, 4:5 aspect ratio, photorealistic, keep facial features identical to reference
```

**Capa de projeto** (troque o trecho entre colchetes)
```
Ultra-detailed 3D render of a floating glass laptop and phone mockup displaying a [dark modern dashboard UI for a task manager app], suspended in a dark void, iridescent liquid chrome shapes orbiting around the devices, cyan and violet rim lighting, soft reflections on a black glossy floor, cinematic composition, centered subject with empty space around, octane render, 8k, 16:10 aspect ratio, no text, no logos
```

**Open Graph**
```
Abstract iridescent liquid metal sphere floating on the right side of a pure black background, cyan, violet and magenta reflections, subtle floating particles, cinematic lighting, large empty dark space on the left for text, minimal, premium, 1200x630, no text
```

## Formulário de contato (Resend)

1. Crie uma conta grátis em [resend.com](https://resend.com) e gere uma API key.
2. Copie `.env.example` para `.env.local` e preencha `RESEND_API_KEY` e `CONTACT_TO_EMAIL`.
3. Sem domínio verificado, o remetente `onboarding@resend.dev` só entrega para o e-mail da sua conta Resend.

Sem a chave, o formulário avisa que não está configurado e sugere o e-mail. A rota (`src/app/api/contact/route.ts`) valida com zod, tem honeypot contra bots e limite de 5 envios por IP a cada 10 minutos.

## Deploy na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório (detecta Next.js sozinho).
3. Em *Settings → Environment Variables*, adicione as variáveis do `.env.example` (com `NEXT_PUBLIC_SITE_URL` = URL final do site).

## Acessibilidade e performance

- `prefers-reduced-motion`: sem scroll suave, sem pin, sem shaders nas imagens; conteúdo aparece estático.
- Mobile: cena mais leve (menos geometria e partículas, sem pós-processamento) e imagens em HTML.
- Qualidade adaptativa: se o FPS cair, a cena baixa a resolução e desliga o pós-processamento.
- Todo texto existe no HTML (nada só no canvas), com `lang`, `hreflang`, sitemap, robots e Open Graph.
