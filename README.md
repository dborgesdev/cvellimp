# CVEL’LIMP

Site de locação de equipamentos e captação de interessados em franquia. A especificação e a cópia aprovadas estão em [docs/project.md](docs/project.md), com referências de composição no [Visual Blueprint](docs/visual-blueprint/sections.md).

## Preview local

Use Node.js 22 e pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Para avaliar o artefato estático, execute `pnpm build` seguido de `pnpm preview`. O build inclui o HTML e os metadados iniciais de `/` e `/franquia`, além da página 404. O formulário prepara a mensagem no WhatsApp e a equipe recebe os dados quando a pessoa envia a mensagem no aplicativo.

## Validação e publicação

Execute `pnpm typecheck`, `pnpm lint` e `pnpm build`. A configuração da Vercel serve `dist/` com URLs limpas. A V1 de avaliação usa `noindex, nofollow`. A indexação e a publicação dependem da aprovação visual do site e da confirmação das condições comerciais com a CVEL’LIMP, conforme o handoff.

As fotografias conceituais de `public/images/home/` e `public/images/franchise/` foram geradas individualmente com ImageGen e condicionadas pelas referências de seção e de equipamento indicadas no [plano de assets](docs/visual-blueprint/assets-plan.md). Os WebPs sociais foram derivados dos heróis finais. A marca e o favicon derivam do logo original em `public/brand/`.
