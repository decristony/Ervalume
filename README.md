# Ervalume

Loja virtual de cuidados para a pele, com cara de aplicativo no celular e painel próprio, feita pela [Orvion Web](https://orvionweb.com).

## [Abrir a loja: decristony.github.io/Ervalume](https://decristony.github.io/Ervalume/)

[![Página inicial da Ervalume no computador e no celular](docs/ervalume.webp)](https://decristony.github.io/Ervalume/)

> A Ervalume é uma marca fictícia, criada para demonstração. Nada é vendido, e clientes e pedidos dos prints são inventados.

## Acessos de demonstração

| Área | Link | Usuário | Senha |
|---|---|---|---|
| Loja | [decristony.github.io/Ervalume](https://decristony.github.io/Ervalume/) | não precisa | não precisa |
| Área do cliente | [decristony.github.io/Ervalume/conta](https://decristony.github.io/Ervalume/conta/) | `user` | `user` |
| Painel do administrador | [decristony.github.io/Ervalume/admin](https://decristony.github.io/Ervalume/admin/) | `admin` | `admin` |
| Acompanhar pedido | [decristony.github.io/Ervalume/pedido](https://decristony.github.io/Ervalume/pedido/) | pedido `1038` | `cliente@exemplo.com` |

Estes acessos só existem na demonstração, que roda inteira no navegador de quem visita.

## A marca

O nome junta **erva** e **lume**, que é luz. O broto no lugar do "v" aparece no logotipo, no ícone, no carregamento e nas telas vazias. A loja toda acontece em uma cena só: luz passando por folhas, com os conteúdos em painéis de vidro.

## Loja

### No computador

![Escolha por tipo, página do produto, rotina em três passos e apresentação da linha](docs/computador.webp)

### No celular

![Início, lista, produto e sacola, no celular](docs/celular.webp)

- Tela de abertura com o broto que se abre e revela a loja por uma janela em forma de folha. Só na primeira página da visita.
- Capa com luz, folhas que se movem e botão de gel com folhas que se abrem.
- Seletor de tipos que troca os produtos no lugar, sem sair da página.
- Rotina em três passos: tire o que não quer, veja o total mudar e leve tudo de uma vez.
- Busca, filtro de preço e estoque, ordenação, favoritos e sacola em gaveta, com opção de desfazer.
- No celular, barra inferior que sai da frente quando o teclado abre.
- Funciona com teclado e respeita o pedido de menos movimento do aparelho.

## Área do cliente

[![Conta do cliente com a lista de pedidos e, no celular, o detalhe de um pedido](docs/area-do-cliente.webp)](https://decristony.github.io/Ervalume/conta/)

Pedidos com situação e rastreio, dados pessoais e endereços.

## Painel do administrador

[![Visão geral do painel com vendas e estoque e, no celular, a edição rápida de preços](docs/painel.webp)](https://decristony.github.io/Ervalume/admin/)

Vendas, pedidos, produtos, estoque, preços rápidos, clientes, relatório em CSV, banners e textos da loja, com as cores da marca, nos modos claro e escuro.

[![Lista de produtos do painel no modo escuro](docs/painel-escuro.webp)](https://decristony.github.io/Ervalume/admin/)

## O que funciona no link

O link é uma versão estática, no GitHub Pages, sem servidor. As mudanças ficam só no navegador de quem visita e não passam do painel para a loja.

| Funciona no link | Só na loja completa |
|---|---|
| Início, categorias e páginas de produto | Compra: endereço, entrega, pagamento e revisão |
| Sacola, rotina, favoritos, busca e filtros | Criar conta, recuperar senha e cupom de desconto |
| Conta do cliente: pedidos, dados e endereços | Cadastro real na lista de novidades e busca do endereço pelo CEP |
| Painel: ver as telas, mudar preços, editar dados e situação do produto, capturar pagamento, baixar o relatório de vendas | Painel: criar e importar produtos, enviar imagens, despachar pedidos e gerenciar usuários |

## O que tem no projeto

- **Loja** (`apps/storefront`): Next.js 16, React 19 e Tailwind CSS 4. O visual da marca está em `src/themes/ervalume` e `src/components/ervalume`.
- **Painel e API** (`apps/backend`): Medusa 2.23.2, com a marca da loja no painel, edição rápida de preços, importação de produtos e edição de banners e textos.
- **Marca** (`clients/ervalume`): cores, textos, logotipo e créditos das fotos.
- **Demonstração** (`apps/storefront/demo`): dados, fotos, o painel sem servidor (`painel`) e o gerador da versão estática.
- **Documentação técnica** (`docs`): [API](docs/API.md), [banco de dados](docs/DATABASE.md), [variáveis de ambiente](docs/ENVIRONMENT.md) e [segurança](docs/SECURITY.md).

O projeto traz também os temas Aurora, Terra e Geada, da mesma base.

## Rodar a loja completa

Precisa de Node.js 22.23.4 ou mais novo, Docker e Git.

```bash
cp .env.example .env
cp apps/backend/.env.template apps/backend/.env     # preencha JWT_SECRET, COOKIE_SECRET e STORE_CLIENT=ervalume
npm install
npm run infra:up                                    # Postgres, Valkey e armazenamento de imagens
npm run db:migrate -w apps/backend
STORE_CONFIG=../../clients/ervalume/store.config.json npm run setup:store -w apps/backend   # mostra a chave da loja
./infra/scripts/create-admin.sh voce@exemplo.com    # no Windows: create-admin.ps1
npm run backend:dev                                 # painel em http://localhost:9000/app
```

Copie `apps/storefront/.env.template` para `apps/storefront/.env.local`, preencha a chave que o `setup:store` mostrou e rode `npm run dev -w apps/storefront` (loja em http://localhost:8000). O banco começa sem produtos: cadastre ou importe pelo painel. O pagamento que vem ligado é de teste.

## Gerar a demonstração

```bash
npm install
npm run demo -w apps/storefront
```

O resultado sai em `apps/storefront/demo/site`, pronto para qualquer hospedagem de arquivos. O endereço padrão é `/Ervalume`; para servir na raiz do domínio, rode com `BASE_PATH=` vazio. O que está no ar fica na branch `gh-pages`.

## Créditos e licença

Código sob a licença [MIT](LICENSE), sobre o Medusa DTC Starter. Fotos do Unsplash, com os autores em [CREDITOS.txt](clients/ervalume/CREDITOS.txt); as pessoas nas fotos não têm relação com a marca. Fontes Newsreader, Outfit e Corinthia (SIL Open Font License).
