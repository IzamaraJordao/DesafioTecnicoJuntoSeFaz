# Café & Afeto

Loja demonstrativa de cafés especiais criada para o desafio técnico de Front-end Júnior. O catálogo oferece 12 cafés em páginas de seis itens, seleção de produtos e checkout responsivo.

## Tecnologias e organização

- React, TypeScript e Vite
- React Hook Form e Zod para formulário e validação
- Lucide React para ícones
- `src/data/product.ts`: catálogo, preços e detalhes dos cafés
- `src/components`: cabeçalho e cartão de produto
- `src/pages`: telas da loja e do checkout
- `src/services/payment`: integração de staging local e fallback demonstrativo

## Executar localmente

Requisitos: Node.js e npm.

```bash
cd cafe-e-afeto
npm.cmd install
```

Para testar as respostas da API em staging, crie `.env` a partir de `.env.example` e preencha `JUNTOSSEFAZ_TOKEN` com seu Bearer token. Não compartilhe nem versione o `.env`.

```bash
npm.cmd run dev
```

O proxy `/__juntossefaz` existe somente no servidor Vite de desenvolvimento. Ele adiciona o Bearer token às chamadas para a API e não envia a credencial ao navegador. Build e preview não incluem esse proxy; nesses modos, o checkout usa o mock local.

## Fluxo de pagamento

1. Adicione produtos à sacola, ajuste quantidades e informe nome e e-mail.
2. Escolha Pix ou cartão. Durante `npm run dev`, o app chama a API de staging; no Pix usa `POST /pix`, e no cartão usa `POST /payments` com `method: "credit_card"`.
3. A API documenta `POST /pix` e um recurso genérico `POST /payments`. O contrato de pagamento por cartão não detalha payload próprio; por isso, o app envia apenas valor, moeda, referência e método. Não coleta nem envia número, validade ou CVV.
4. A resposta Pix de staging inclui um `pix_code` simulado e não pagável. A tela mostra o código textual sem encaminhá-lo a outro serviço.
5. As ações de aprovação, cancelamento e recusa acionam os endpoints simulados da API. A interface identifica esses resultados como sandbox, sem cobrança real.

A documentação oficial está em [Juntos Se Faz Gateway API](https://www.juntosefaz.com.br/gateway/docs). O proxy de desenvolvimento serve apenas para este teste local: não é um backend de produção e não deve ser implantado. A avaliação não recebe credenciais; o `.env` é ignorado pelo Git.

## Scripts

```bash
npm.cmd run build
npm.cmd run lint
npm.cmd test
```

## Testes automatizados

A suíte Vitest em `test/` cobre o mock de pagamento: criação pendente para Pix e cartão, código Pix marcado como não pagável, validação do valor e dos dados do cliente, e estados simulados de sucesso, cancelamento e falha. Também verifica que a criação pelo mock não faz chamadas de rede. Os timers são controlados para manter os testes rápidos e determinísticos.

Não há testes de componente ou de integração visual configurados. Não use dados reais de pagamento.

## Uso de inteligência artificial

GitHub Copilot foi usado como apoio para interpretar requisitos, estruturar componentes, organizar os dados, implementar validação, criar testes unitários para o mock e redigir esta documentação. O código foi revisado por inspeção e validado com build, lint e a suíte Vitest. O candidato deve compreender e conseguir explicar o código e os limites da integração.
