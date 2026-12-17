# Design system — Direção B aprovada

Os valores abaixo são decisões implementáveis para realizar o design aprovado, não medidas supostamente extraídas de pixels de imagens geradas. Use os screenshots íntegros e detalhes para ajustar o resultado, preservando relações, sem substituir a composição. O design da página inicial e da franquia é único, não dois temas separados.

## Tokens e aplicação

| Token | Valor | Função |
|---|---|---|
| navy | #06152B | hero, seções cinematográficas, rodapé |
| navy-deep | #031126 | extremidade escura de gradientes e fundo do footer |
| blue | #0757CC | CTA primário, destaques sobre branco, faixa CTA |
| blue-hover | #0649AE | hover/active |
| blue-light | #EAF3FC | fundos de ícones e mini-blocos |
| cyan | #69DDEB | palavra de destaque sobre navy, bordas/luz discreta |
| cyan-dark | #067A9D | destaque sobre branco (contraste; não usar ciano claro para texto pequeno) |
| white | #FFFFFF | texto branco em dark, superfícies |
| ice | #F5F8FC | alternância de fundo claro e cards |
| ink | #0A1630 | headlines claras |
| body | #29364C | texto secundário sobre branco |
| muted-dark | #C7D4E5 | texto de apoio em navy |
| line-light | #D5E0EF | divisórias/inputs |
| line-dark | #1B4261 | divisórias dark |
| focus | #00A3D5 | ring visível, contraste contextual |
| WhatsApp | #16BD66 | somente ícone flutuante convencional, conforme mockup; demais CTAs azuis |

Não adicionar cores decorativas, laranja, verde no tema, gradientes roxos, glassmorphism genérico, brilho excessivo, ilustrações 3D ou fundos genéricos. Plantas/fotos naturais são permitidas. Contraste WCAG AA para texto e controles; destacar ciano somente onde legível. Componentes devem ser opacos por padrão; diagrama/ciclo admite transparência navy localizada.

## Tipografia

Família **Manrope** (licença OFL, obter arquivos oficiais/licenciados, woff2 local e subset latin/latin-ext); fallback system-ui, Arial, sans-serif. Escolha implementável baseada na geometria larga/compacta arredondada do mockup; manter a personalidade e conferir o resultado em render, sem escolher outra fonte por preferência. Peso 750–800 para H1/H2 (usar 800 ou fonte variável), 700 H3/CTA, 400/500 corpo, 600 menus.
- H1 desktop 64–74px clamp (ex.: clamp(42px,5vw,72px)), line-height 1.03–1.08, tracking -0.045em; largura 600–680px conforme hero, destacar frase ciano. Home 3 linhas desktop, franquia 2–3. Tablet 42–56px, mobile 36–42px (320px 32–36px), line 1.08–1.12; sem palavra cortada. Usar quebra intencional quando necessário, não largura fixa.
- H2 desktop 42–54px (clamp), line-height 1.08–1.14, tracking -0.035em, mobile 28–36px, cabeçalhos menores 26–30px. H2 deve ter espaço para múltiplas linhas; texto natural.
- H3 25–30px desktop, 20–24 mobile, 1.18. Corpo principal hero 21–25px desktop, 16–19 mobile; outras seções 16–19px, line 1.45–1.65. Nav 15–16px/700. CTA 16–18px/700, microcopy 13–14, labels 14–16, disclaimer mínimo 13px no desktop e mobile com contraste; nunca sacrificar legibilidade.
- Usar cópia de project.md. Sem y-axis stretch ou conversão de texto para imagem.

## Layout

- Container central max 1280px a 1440 viewport, margens 48–64px; 1024 margem 32px; 768 margem 24px; mobile 20px (320: 16px). Header/full bleed hero/fundos/faixas ocupam toda viewport, conteúdo no container. Footer mesmo alinhamento.
- Breakpoints Tailwind: sm 640, md 768, lg 1024, xl 1280, 2xl 1536. Priorizar fluidez. Grid desktop 12 colunas/gap 24–32px, tablet 8/gap 20, mobile 4/gap 12–16. Spacing base 4px; escala 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96. Seções internas vertical 56–88px desktop, 44–64 tablet e 40–56 mobile; blocos densos variam mediante screenshot. Não uniformizar altura ou transformar tudo em cards. Título–conteúdo 24–40px desktop.
- Header branco desktop altura 80–96px, logo aproximadamente 176–216px de largura visual proporcional, menu central/direita e botão CTA compacto. Mobile 72–80px logo ~130–150px, botão hamburger 48px, menu aberto em painel branco acessível com links e CTA; não esconder conversão. Sticky somente header único, sombra discreta após scroll se usada.
- Hero desktop altura visual ~650–750px em 1440, sem exigir vh rígida; faixa de benefícios 72–88px; foto cobre 100% sem distorção, texto em primeiro plano com área negative space esquerda. Gradiente linear escuro navy (esquerda opaca 80–95%, centro 45–60%, direita 0–15%) e leve vinheta bottom local, ajustar com imagem para referência, não encobrir equipamento. Mobile reorganiza texto/CTA e imagem vertical conforme mobile, preservando objeto e legibilidade; hero content não preso em altura fixa.
- Cards de equipamento 2 colunas, foto ~1.55:1, bottom ice, raio 16–20px; texto e CTA, altura equilibrada. Mosaic assimétrico com grande tile (~42% largura), 5 tiles menores, fotos com raio 16–20px e tags sobre fundo navy escurecido para contraste.
- CTAs raio 9–12px (não pílulas), tamanho 50–58px, padding horizontal 24–32, fundo azul saturado com leve gradiente azul quando igual ao mockup, não glow exagerado. Botão secundário transparente (link branco sublinhado no dark), focus-visible ring 2–3px + offset. Hover cor/sombra leve, active scale .98, disabled só quando necessário. Botões mobile largura confortável e área 48px.
- Ícones lineares simples 2px, 24–32px em geral, 40–50px nas etapas, ciano sobre navy, azul sobre branco. Sem emojis decorativos. Marca no logo original com recorte apenas de margem/fundo, sem redesenhar; footer logo em placa branca com raio 12px; favicon derivado do símbolo original. 
- FAQ rows radius 10–12px, border line-light, fundo ice, padding 16–20px; cabeçalho semântico, chevron rotates, conteúdo abaixo. Inputs radius 10px, altura >=48px, labels fora/above, borda line-light e fundo ice; estado de erro claro com texto/aria, não só cor. Form branco radius 20px, desktop 2 colunas de campos e CTA cheio; mobile 1 coluna.
- WhatsApp fixo radius 999, 56px desktop/52px mobile + margem 16–24 e safe area; contraste verde/branco como referência, hover discreto; não usar verde em mais elementos.

## Motion e responsividade

Movimento intencional, cinematográfico e subordinado à leitura/conversão. Usar transform/opacity e IntersectionObserver ou solução leve; nunca bloquear conteúdo/CTA enquanto animação carrega. Easing padrão cubic-bezier(.22,1,.36,1); rápido ease-out; nenhum scroll hijack ou cursor custom.

| Elemento | Gatilho/estado inicial → final | Duração |
|---|---|---|
| Hero | imagem 1.035 → 1 ao carregar (somente transform, imagem já visível); texto estável, apoio/CTA podem entrar 8px → 0, opacidade .9 → 1 | 900ms imagem; 350–450ms apoio |
| Hero parallax | scroll desloca foto/fundo até 16–22px desktop, conteúdo/reflow imóvel | ligado à rolagem, limitado, sem jank |
| Equipamento | hover/focus imagem 1 → 1.035 dentro do crop e CTA realçado | 250ms |
| Mosaic | entrada a 15% viewport, imagens de opacidade .75 → 1, translateY 12 → 0 em cascata 60ms (não esconder sem JS) | 400ms |
| Faixas e seções foto/texto | só elementos-chave revelam de forma breve, sem fade repetido em cada item | 450ms |
| Ciclo | na entrada, segmentos/setas e números 1→2→3 aparecem em ordem (250ms intervalo), sem loop agressivo; máquina intacta, pode ter luz suave estática | 400ms por passo, total ~900ms |
| Comparador | posição instantânea acompanha gesto/teclado, feedback visual de foco; sem lag | interação direta |
| FAQ | expand/collapse, chevron 0→180°, conteúdo não cortado | 220ms |
| Form | erro/foco e validação inline, sem animação distrativa; CTA estado ativo acessível | 150–200ms |
| Menu mobile | panel abre com opacity/translateY leve; foco gerenciado; Escape fecha | 180–220ms |

prefers-reduced-motion: desabilitar entradas/deslocamento, parallax, ciclos animados e smooth scroll; mostrar diagramas/dados integralmente, manter slider teclado/toque e navegação. Mobile sem parallax ou com efeito zero por padrão, evitar hover dependente; nenhum layout shift e nenhuma animação essencial para revelar conteúdo. Testar reprodução real e 320/375/390, 768, 1024, 1440 conforme necessário.

## QA de fidelidade

Ajustar com screenshots side-by-side e visualização em escala equivalente: margens, relação de áreas, distribuição das imagens, sombras/crops, textos, escala, ordem, contraste, ritmo, legibilidade. Não normalizar todas as seções em cards; usar só componentes que preservam o desenho. Se o render estiver mais plano, genérico, excessivamente escuro ou drasticamente diferente do mockup, não aceitar; corrigir assets/layout antes de apresentar. Não forçar pixel diff nem interpretar diferenças de render/viewport como autorização de redesign.
