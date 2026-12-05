# FA Pinturas

Prévia institucional de página única para a FA Pinturas, em Itajaí. Inclui orçamento por WhatsApp, etapas do atendimento, serviços, diferenciais, depoimentos e simulador de cores com máscara da fachada.

## Executar

Requer Node.js 22 ou superior e pnpm 11, conforme a versão indicada em `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Para verificar o TypeScript, gerar a distribuição e executar a prévia de produção:

```sh
pnpm check
pnpm build
pnpm preview
```

O Vite grava a distribuição estática em `dist/`. O projeto usa React, TypeScript, CSS e os ícones Phosphor. As fontes Manrope e Shadows Into Light são locais. O arquivo de lock é o `pnpm-lock.yaml`.

## Editar dados, textos e imagens

- `src/business.ts` concentra nome, contatos, área de atendimento, história de Francisco e mensagens de orçamento. Ao trocar o número, atualize `phone` em formato internacional com apenas dígitos e `phoneDisplay` no formato visível.
- `src/App.tsx` contém as opções de pintura, o processo e os serviços. `src/LowerSections.tsx` contém o card de diferenciais, os depoimentos e a paleta de fachada.
- Para usar uma foto autorizada do avaliador, salve-a em `public/assets/testimonials/` e preencha `photo` no depoimento correspondente com o caminho a partir de `public/`. Sem foto, o site usa as iniciais.
- Para substituir os elementos visuais, consulte [os arquivos de imagem e suas origens](docs/assets.md). Na troca da casa, atualize a máscara e a foto em conjunto, com as mesmas dimensões.

## Publicação definitiva

Confirme os dados em [revisão de conteúdo](docs/content-review.md). Configure o domínio definitivo no provedor de hospedagem e sirva a pasta `dist/`. Antes de publicar, defina a URL canônica, o valor de `og:url` e a URL absoluta de `og:image` em `index.html`. Atualize o campo `url` dos dados estruturados em `src/main.tsx` e remova `noindex, nofollow` após a aprovação da versão pública.
