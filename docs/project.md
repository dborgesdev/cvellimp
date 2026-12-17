# CVEL’LIMP — especificação autossuficiente de implementação

## Status e autoridade

Projeto A (institucional + landing de franquia), aprovado visualmente pelo usuário em 17/12/2026, após escolha da direção B cinematográfica e apresentação das páginas completas e composições mobile. Instrução final, literal: “Aprovado. Quero que você garanta que o codex vai reproduzir exatamente o visual apresentado, gerando as mesmas imagens dos equipamentos. Não temos as fotos reais, então usaremos os equipamentos conceituais para compor o site, exatamente o que você apresentou aqui”.

Design aprovado, implementação e aprovação do site real ainda pendentes. Não autoriza commit, push, merge, deploy ou divulgação dos valores preliminares. A reprodução fiel é requisito de aceite, não recomendação. A geração é estocástica: o objetivo é equivalência perceptiva e fiel à composição, à geometria dos equipamentos e à fotografia, não identidade binária/pixel a pixel. Não substituir o design por interpretação própria. A ausência de fotos reais NÃO é pendência de assets: a opção por representações conceituais foi aprovada. Elas não são registros da frota real nem de desempenho, não devem ser anunciadas como produto de marca/modelo específico. A aparência aprovada deve ser preservada em todas as imagens.

Fontes normativas anexadas: `normative/factory-methodology.md` 2.9 e `normative/visual-blueprint.md` 2.0. Leia integralmente. As seções, design system, movimento e assets estão especificados nos três documentos do Blueprint; as referências aprovadas têm autoridade de composição. Em conflitos entre texto do mockup (gerado) e os fatos/copy divergências explicitamente normalizadas neste projeto, prevalece esta especificação; alterações materiais exigem consulta.

## Identificação e fontes

- Marca pública: CVEL’LIMP (nome CVEL LIMP no formulário; preservar desenho do logo original).
- Responsável: Joyce Guedes Arantes Czelusnicki; não publicar dados pessoais.
- Localização pública: Cascavel, PR, Brasil. Sem endereço de loja física informado. Não inventar endereço ou outras cidades; Toledo aparece no HTML preliminar, mas não confirmada separadamente.
- WhatsApp: (45) 99826-4154; canônico internacional 5545998264154; `https://wa.me/5545998264154`.
- E-mail: cvellimp@gmail.com, confirmado pelo usuário para inclusão apesar de “sem e-mail” no PDF.
- Instagram: https://www.instagram.com/cvel_limp/
- Domínio: https://cvellimp.com.br/; repositório https://github.com/dborgesdev/cvellimp; pasta local D:/_dev-projects/cvellimp. GitHub foi consultado no briefing: acessível, tamanho reportado zero, default main; verificar estado atual local/remoto antes de iniciar.
- Originais: PDF do briefing, HTML conceitual fornecido pela dona, capturas Instagram e referências concorrentes em `source-material/`; logo em `../public/brand/cvellimp-original.webp`. HTML não é código para copiar nem executar; suas imagens de modelos específicos não são confirmação de frota. Não reaproveitar assets concorrentes.
- Benchmarks efetivamente consultados: https://facilimpa.com.br/ (franquia de locação; aproveitar raciocínio de economia compartilhada, não layout); https://sofanovodenovo.com/ e https://sofanovodenovo.com/franquia (separação de serviços e franquias, hierarquia/CTAs; não copiar identidade, depoimentos ou números). A CVEL’LIMP aluga equipamentos, NÃO executa a higienização na casa do cliente. Os concorrentes não validam fatos da CVEL’LIMP.

## Objetivo, público, oferta, conversão

Principal: despertar interesse e gerar contatos qualificados de empreendedores para expansão futura da franquia. Secundário: gerar locações da empresa local. Público inferido (não alegar demografia): consumidores que desejam higienizar por conta própria sem comprar máquinas; empreendedores que buscam uma operação com estrutura enxuta. Oferta confirmada: extratoras profissionais e lavadoras de alta pressão; possibilidades de limpeza de sofá, colchão, tapete, cadeira, poltrona e bancos de veículos, respeitando compatibilidade/material e instruções. Benefícios de franquia descritos pela cliente: modelo Home Based, sem loja física, sem experiência anterior obrigatória, treinamento/orientação e suporte, sem executar limpeza dos clientes, possibilidade de ampliar a frota conforme demanda. Marca em preparação de expansão, sem número de franqueados informado. Não alegar faturamento certo, lucro, payback, garantia, crescimento, prêmios, depoimentos ou certificações.

## Sitemap, navegação e conversão

- `/`: institucional de locação; âncoras `#equipamentos`, `#como-funciona`, `#sobre`; seção franquia liga à rota `/franquia`. Header: Início, Equipamentos, Como funciona, Sobre, botão Seja franqueado. Logo aponta para /. 
- `/franquia`: aquisição de interessados; âncoras `#modelo`, `#investimento`, `#contato`. Header: Início (/), Locação (/#equipamentos), O negócio (#modelo), Seja franqueado (rota atual, ativo), Fale conosco (#contato). Logo aponta para /. Header compartilhado com menu dependente da rota, sticky discreto apenas quando útil; nenhuma duplicação do header no DOM. Um único footer em cada página.
- Navegação real sem reload desnecessário; links para âncoras com offset do header, back/forward, menu mobile acessível; route change atualiza title/metadata e rolagem ao topo, preservando hash intencional.
- CTA de locação abre WhatsApp com intenção específica. CTA de franquia no hero vai para #contato, secundário #modelo; na seção modelo, #investimento ou #contato. CTA institucional para franquia vai para /franquia, não para WhatsApp direto. Footer permite ambas as jornadas.
- Número canônico 5545998264154. Mensagens: home/float “Olá! Gostaria de informações sobre a locação de uma máquina da CVEL’LIMP.”; extratora “Olá! Gostaria de consultar a disponibilidade e as condições de locação de uma máquina extratora da CVEL’LIMP.”; pressão “Olá! Gostaria de consultar a disponibilidade e as condições de locação de uma lavadora de alta pressão da CVEL’LIMP.”; franquia/float “Olá! Gostaria de conhecer o modelo de franquia CVEL’LIMP e a disponibilidade para minha cidade.”. Codificar com encodeURIComponent; nunca usar link fake. Link externo em nova aba com noopener/noreferrer quando pertinente.
- Botão WhatsApp reconhecível fixo inferior direito, em ambas as rotas, desktop/mobile, respeitando safe area e teclado/foco. Exigir área >= 48px, rótulo acessível e que não cubra controles. Rodapé texto exato “Desenvolvido por Douglas Borges - Smart Local” link https://smartlocal.com.br em nova aba rel noopener noreferrer.

## Copy final — página inicial (ordem aprovada)

1. Hero H1 “Sua casa renovada. Sem precisar comprar uma máquina.” (segunda frase ciano). Apoio “Alugue extratoras e lavadoras de alta pressão para cuidar dos seus espaços.”. CTA “Quero alugar uma máquina” (WA), secundário “Conheça os equipamentos” (#equipamentos). Faixa de benefícios: Economia · Praticidade · Autonomia.
2. Equipamentos H2 “O equipamento certo para cada limpeza.” Cards H3 “Máquinas extratoras” — “Ideais para higienizar estofados, tapetes, colchões e carpetes.”; “Lavadoras de alta pressão” — “Para limpar quintais, calçadas, muros e áreas externas compatíveis.”; ambos “Consultar disponibilidade” (mensagem por categoria).
3. Aplicações H2 “Uma locação. Muitas possibilidades.” Seis imagens: Sofá, Colchão, Tapete, Cadeira, Banco de carro, Poltrona. Pequeno texto legível abaixo se necessário: “Utilize os equipamentos conforme as instruções e a compatibilidade de cada superfície.”
4. Vantagens H2 “A limpeza nas suas mãos.” Linhas: “Economize sem comprar”; “Limpe no seu ritmo”; “Use equipamento profissional”.
5. Processo H2 “Como funciona a locação?” 1 “Consulte a disponibilidade” — “Veja as datas e planeje sua locação.”; 2 “Combine a locação” — “Defina o período e combine os detalhes com nossa equipe.” (não confirmar logística não informada); 3 “Faça sua limpeza” — “Higienize seus estofados com autonomia.” CTA “Falar no WhatsApp”.
6. Comparador H2 “Veja o potencial da limpeza.” Apoio “Mais cuidado com os seus estofados.” (não prometer resultados ou saúde). Labels Antes / Depois; legenda visível “Demonstração ilustrativa. O resultado depende do material, da sujeira e da utilização.”; não simular prova real. Slider interativo acessível.
7. Sobre H2 “Cuidado com a sua casa. Liberdade para escolher.” Corpo “A CVEL’LIMP atua com locação de máquinas de limpeza em Cascavel, PR.” Link “Conheça nosso Instagram”.
8. Teaser franquia H2 “Um novo negócio começa com uma ideia simples.” Corpo “Conheça o modelo de franquia CVEL’LIMP.” CTA “Conhecer a franquia” (/franquia).
9. FAQ H2 “Dúvidas sobre a locação?”:
   - Quais itens posso limpar? “Com a extratora, você pode higienizar sofás, colchões, tapetes, cadeiras, poltronas e bancos de carro, conforme as instruções e a compatibilidade do material.”
   - Preciso saber usar a máquina? “Consulte nossa equipe sobre o funcionamento e as orientações de uso antes de alugar.”
   - Como consultar disponibilidade? “Fale com nossa equipe pelo WhatsApp para consultar datas, condições e detalhes da locação.”
   - Vocês realizam a higienização? “Não. A CVEL’LIMP aluga os equipamentos para que você realize sua própria limpeza.”
10. CTA final “Pronto para renovar seus espaços?” botão “Alugue pelo WhatsApp”.
11. Footer: logo original, links Início, Equipamentos, Franquia, telefone, e-mail, Cascavel – PR, Instagram, crédito especificado.

## Copy final — página franquia (ordem aprovada)

1. Hero H1 “Leve a CVEL’LIMP para sua cidade.” (sua cidade em ciano). Apoio “Um modelo de locação de máquinas para quem quer empreender com estrutura e autonomia.” Botões “Conhecer a franquia” (#contato), “Entenda o modelo” (#modelo). Faixa Home Based · Treinamento e suporte · Sem executar a limpeza.
2. #modelo H2 “Um equipamento. Novas locações.” Corpo “O cliente aluga, faz a própria limpeza e devolve a máquina. O equipamento pode voltar a ser alugado.” CTA “Conheça o modelo” (#investimento ou #contato, preferir #investimento).
3. Mercado H2 “Acesso em vez de propriedade.” Fotos sofá, colchão, banco de carro. Texto curto (seção não precisa de métricas): “O consumidor pode acessar equipamentos profissionais sem precisar comprá-los. A mesma máquina pode atender diferentes clientes em locações sucessivas.”
4. Ciclo H2 “Alugou. Recebeu. Alugue novamente.” Diagrama: 1 Reserva e locação; 2 Recebimento e uso pelo cliente; 3 Devolução e nova locação. O ciclo pressupõe conferência, limpeza e preparação do equipamento antes de relocar; texto curto acessível pode explicitar isso. Não prometer receita constante.
5. Operação H2 “Uma operação pensada para ser enxuta.” Benefícios: Home Based; Sem loja física; Sem experiência anterior; Sem executar a limpeza; Expansão da frota conforme a demanda. Termo Home Based entendido como operação a partir de espaço adequado, sujeito a requisitos da franqueadora.
6. Suporte H2 “Você não precisa começar do zero.” Linhas: Treinamento inicial; Orientação na implantação; Suporte à operação. Sem inventar duração, materiais ou garantias.
7. #investimento H2 “Seu negócio próprio, com estrutura enxuta.” Corpo “Conheça as condições comerciais e a disponibilidade da sua região.” Card “R$ 40 mil” / “Investimento inicial de referência*”; “R$ 10 a 15 mil” / “Faturamento mensal estimado*”; rodapé visível “*Valores preliminares, sujeitos à confirmação. Não representam garantia de faturamento ou retorno.” CTA “Conversar com a expansão” (#contato). Valores são informados pela cliente no briefing, não comprovados; V1 privada representa exatamente a composição aprovada. Antes de publicar, exigir confirmação da Joyce, base das estimativas e condições do investimento/COF; sem validação, bloquear a publicação dessa alegação e pedir decisão sobre copy substitutiva. Nunca publicar como lucro ou promessa, nunca afirmar “a partir de” sem confirmação. Mobile inclui ambos os valores e nota.
8. Marca H2 “A marca por trás do negócio.” Corpo “A CVEL’LIMP atua com locação de equipamentos em Cascavel, PR, e está preparando sua expansão.” Foto conceitual.
9. FAQ H2 “Conheça os detalhes.”:
   - Preciso de loja física? “O modelo proposto é Home Based, com espaço adequado à operação e aos equipamentos. Consulte as condições com a equipe de expansão.”
   - Preciso de experiência? “Experiência prévia não é obrigatória; o modelo prevê treinamento inicial e orientação.”
   - Preciso executar a limpeza? “Não. O foco é a locação dos equipamentos para que os clientes realizem a própria limpeza.”
   - Como consultar minha cidade? “Preencha o cadastro para conversar com a equipe de expansão e verificar a disponibilidade da região.”
10. #contato H2 “Leve a CVEL’LIMP para sua cidade.” Formulário e botão “Enviar pelo WhatsApp” (ver abaixo).
11. Footer comum.

## Funcionalidades e formulário

- Formulário somente client-side, sem backend/CRM/planilha e sem armazenamento ou coleta silenciosa. Campos (labels explícitos, não apenas placeholder): Nome completo; WhatsApp (DDD + telefone; permitir formatação); E-mail; Cidade / UF (texto claro ou dois campos); Capital disponível (Até R$ 40 mil; R$ 40 a 60 mil; Acima de R$ 60 mil; selecione); Quando pretende iniciar? (Imediatamente; Em até 3 meses; Em até 6 meses; Estou pesquisando; selecione). Categorias provenientes do HTML preliminar para qualificação, não oferta. Campos obrigatórios, erro inline acessível, não redirecionar se inválidos. Nome/email/WhatsApp/cidade verificados de modo proporcional; sem restrições absurdas.
- Microcopy antes do submit: “Ao continuar, você abrirá o WhatsApp com seus dados preenchidos para conversar com a equipe de expansão. Revise e envie a mensagem por lá.” O clique monta mensagem clara, inclui os seis valores em linhas separadas, encodeURIComponent e direciona ao WhatsApp; não declarar que dados foram enviados pelo site. Evitar log de PII e analytics com conteúdo do formulário. Nenhuma credencial ou API necessária.
- FAQ em accordion semântico com teclado, aria-expanded e focus; conteúdo disponível para leitura sem motion. Slider comparador: duas imagens do MESMO tecido/ângulo/iluminação, antes/depois conceituais, alinhadas a 50%; input range 0–100, setas de teclado, touch + mouse, aria-label, fallback visível e disclaimer sempre acessível. Não usar imagem já achatada com controle.
- Instagram e e-mail funcionais: mailto:cvellimp@gmail.com, URL indicada; sem inventar redes. Não incluir sistema de reservas/pagamento, CMS, mapas ou preços de locação não fornecidos. Não inventar horários.

## SEO

- Home title: “Locação de máquinas de limpeza em Cascavel | CVEL’LIMP”. Description: “Alugue máquinas extratoras e lavadoras de alta pressão com a CVEL’LIMP em Cascavel, PR. Consulte a disponibilidade e as condições pelo WhatsApp.” Busca: aluguel de extratora Cascavel, locação de máquinas de limpeza, aluguel de lavadora de alta pressão Cascavel, higienização por conta própria.
- Franquia title: “Seja franqueado CVEL’LIMP | Locação de máquinas de limpeza”. Description: “Conheça o modelo de franquia CVEL’LIMP, baseado na locação de máquinas de limpeza, operação Home Based, treinamento e suporte. Converse com a equipe de expansão.” Busca: franquia locação extratoras, franquia aluguel de máquinas de limpeza, franquia Home Based. Não usar números preliminares em metas.
- Canonical absoluto https://cvellimp.com.br/ e https://cvellimp.com.br/franquia. Um H1 por rota; H2/H3 coerentes; lang pt-BR, charset UTF-8, viewport, favicon derivado do logo, OG/Twitter específicos por rota em 1200x630 com imagens conceituais sem marcas inventadas; sitemap ambos os URLs, robots.txt com sitemap, indexável apenas produção autorizada. JSON-LD Organization/LocalBusiness somente dados comprovados (nome, URL, telefone, email, área Cascavel, sameAs Instagram); sem endereço inventado, rating ou claims. Preferir Organization + Service/areaServed confirmados, não preencher dados artificiais.
- Noindex em previews privados conforme configuração; evitar indexar URL provisória. SPA precisa metadados por rota também no HTML inicial para compartilhamento/crawlers: produzir HTML estático por rota no build via estratégia simples (pré-render/geração da versão HTML e metadata, sem runtime SSR em produção) se viável, validar acesso direto /franquia e OG; não trocar stack nem usar serviço pago. Se faltar suporte viável, documentar e corrigir antes de aceite.

## Arquitetura e deploy

React + TS + Vite + Tailwind, pnpm com lockfile único, Lucide para ícones gerais; WhatsApp e Instagram reconhecíveis, usar ícones de marca licenciados ou implementação SVG autoral somente quando necessário. Motion opcional só se justificado pelo diagrama ou scroll; CSS transform/opacity por padrão. React Router ou roteamento simples adequado para duas rotas reais; app/rotas compõem componentes. Sem servidor, APIs, tokens, env secrets, database, cookies ou rastreadores. Preferência Vercel para estático portátil, dist, pnpm build, fallback de rota em produção sem engolir assets/arquivos estáticos; preservar /franquia e 404 adequada. Preparar config do host e confirmar domínio/DNS antes de publicar. pnpm dev, pnpm lint, pnpm typecheck, pnpm build e testes pertinentes. Nenhuma implantação nesta etapa.

## Blueprint e referências aprovadas

Leia `visual-blueprint/design-system.md`, `sections.md`, `assets-plan.md`.
- `references/home/00-full-page.png` reúne as seções home em ordem; 01 hero/equipamentos, 02 aplicações/vantagens/processo/comparador, 03 sobre/franquia/FAQ/CTA/footer.
- `references/franquia/00-full-page.png` reúne as seções em ordem; 01 hero/modelo/mercado, 02 ciclo/operação/suporte, 03 investimento/marca/FAQ/captação/footer, 04 direção B original escolhida.
- `references/mobile/00-critical-compositions.png`: composição mobile corrigida (hero locação, aplicações/comparador, hero franquia, investimento/formulário). Não omitir nenhuma seção ou campo; detalhes mobile em sections.md.
- `references/asset-reference/`: recortes auxiliares extractor-master, pressure-washer-master, nozzle-master. São referências condicionantes da geração, NÃO assets de produção. Não recortar mockup para publicar.
- Cabeçalho repetido em grupos detalhados é artefato de geração; seguir full-page com um cabeçalho. Não copiar sublinhado ativo errado; cada rota ativa correta. Textos corrigidos, labels de formulário e todas as informações preservam fatos e acessibilidade. Priorizar página integral e detalhes, não alterar por conveniência.

## Pendências e aceite

Bloqueadores de publicação: confirmar condições comerciais/estimativa e disponibilidade da região de franquia com a Joyce; aprovação do site real pelo usuário, autorização de operações Git/deploy e confirmação de domínio quando aplicável. Não bloquear V1 por fotos reais ausentes: geração conceitual autorizada. Não inventar meios de retirada, preços, horários ou condições.
- V1 completa, não skeleton. Todos os assets finais gerados e otimizados; nenhuma imagem de placeholder. Referência da extratora/pressão reproduzida e consistente, sem equipamento amarelo, aspirador doméstico genérico ou equipamento real substituto, sem logo na máquina; não chamar de modelo da frota real. 
- Comparação visual side-by-side por seção e captura de páginas inteiras, 1440/1024/768/390/375/320 conforme necessário. Verificar logo, geometria/layout, foco fotográfico, profundidade, gradientes, proporções, fontes/hierarquia, paleta, CTA, ritmo, espaços, header/footer e motion. Reprovar redesign, mudança de ordem, substituição de equipamentos/estética, excesso/ausência de efeitos, textos ilegíveis, copy errada, ausência de seção, overflow. Capturas de grupos não são baselines de regressão; não impor igualdade pixel a pixel. 
- Inspecionar teclado/touch, slider, FAQs, envio WA sem submissão efetiva da mensagem; validar links e mensagens, menu e foco, no console errors, reduzido. No layout final, crédito e float ambos os pages. 
- Typecheck/lint/build, deployability, SEO e auditoria arquitetura Tailwind/TSX obrigatórios. Fábrica QA central na pasta D:/_dev-projects/fabrica-qa: leia README/skill, rode perfil completo para V1 e rotas / + /franquia, com viewports e referências quando suportado, consulte summary.md e evidências, trate alertas e reexecute checks afetados. A ferramenta não substitui testes nem inspeção visual/motion real. Se indisponível, verificação equivalente documentada. Antes do merge/release perfil release, artefato definitivo commit aprovado, homologação produção perfil rápido conforme norma.
- Entregar URL/como abrir preview, capturas e evidências (fora do repo por padrão), alterações, checks reais e limitações. Não declarar aprovado sem avaliação do usuário. Uma branch/ciclo de refinamento, não commits/deploy sem autorização. 
