# Café & Afeto ☕

Loja demonstrativa de cafés especiais criada para o desafio técnico de Front-end Júnior. A aplicação inclui catálogo paginado, sacola com controle de quantidades e checkout responsivo com opções de Pix e cartão.

## Tecnologias

- React e TypeScript
- Vite
- React Hook Form e Zod
- Lucide React
- CSS
- Vitest

## Funcionalidades

- Catálogo com 12 cafés e paginação de seis produtos por página.
- Adição de produtos à sacola, alteração de quantidades e remoção de itens.
- Cálculo do total do pedido.
- Formulário de checkout com validação de nome e e-mail.
- Seleção de Pix ou cartão.
- Estados demonstrativos de pendência, conclusão, cancelamento e falha.
- Layout responsivo para desktop e dispositivos móveis.

## Estrutura

```text
src/
├── assets/                     # Imagens dos produtos e da página inicial
├── components/                 # Cabeçalho e cartões de produto
├── data/                       # Catálogo e tipos dos produtos
├── pages/                      # Loja e checkout
├── schemas/                    # Validação do checkout
├── services/payment/           # Tipos e operações do mock de pagamento
├── App.tsx                     # Estado da sacola e composição das telas
└── App.css                     # Estilos da aplicação
test/                           # Testes unitários do serviço de pagamento
```

`App` mantém o estado da sacola e alterna entre loja e checkout. `Home` organiza catálogo e paginação; `ProductCard` apresenta cada item e suas ações. `Checkout` cuida do formulário, resumo e feedbacks, usando o schema Zod com React Hook Form. `paymentService` concentra a simulação local dos estados de pagamento.

## Como executar

Requisitos: Node.js e npm.

```bash
npm install
npm run dev
```

Para validar o projeto:

```bash
npm test
npm run lint
npm run build
```

## Pagamento demonstrativo

O checkout usa exclusivamente um mock local para Pix e cartão. Não faz chamadas de rede, não precisa de token ou arquivo `.env`, e funciona da mesma forma em desenvolvimento, build e preview.

O mock cria uma referência local e apresenta estados pendente, sucesso, cancelamento e falha para demonstrar a interface. A ação de sucesso é somente uma mudança de estado visual: não autoriza, captura nem confirma pagamento. O código Pix gerado é fictício e não pagável. O formulário não solicita nem envia número do cartão, validade ou CVV.

### Referência à documentação da API

A [documentação oficial da Juntos Se Faz Gateway API](https://www.juntosefaz.com.br/gateway/docs) foi consultada para entender os recursos de pagamento. Ela descreve a criação de Pix por `POST /pix` e o recurso genérico por `POST /payments`. Uma resposta Pix observada durante a avaliação externa da API continha `id`, `status`, `environment`, `simulated` e `pix_code`; o código retornado era simulado e não pagável.

A API requer autenticação Bearer, e chamadas diretas do navegador encontraram uma limitação de CORS no ambiente testado. Como o escopo deste projeto é front-end e não inclui backend, proxy ou exposição de credenciais, esses endpoints não são chamados pela aplicação. O mock mantém a demonstração local sem representar uma transação real.

Os testes automatizados em `test/paymentService.test.ts` cobrem criação demonstrativa para Pix e cartão, validações e estados de sucesso, cancelamento e falha. Um dos testes verifica que a criação do pedido não faz chamadas de rede.

## Configuração adicional

O projeto não exige variáveis de ambiente. O arquivo `.env.example` registra essa condição; não é necessário copiá-lo para executar a aplicação.

- **Banco de dados:** não se aplica; o projeto não possui backend nem persistência.
- **Swagger UI:** não se aplica; não há API própria para documentar ou testar.
- **API hospedada:** não existe; o checkout usa apenas o mock local.

## Limites do escopo

Este projeto é uma aplicação front-end de demonstração. Não possui backend, banco de dados, interface Swagger ou API hospedada pelo projeto.

## Uso de inteligência artificial

GitHub Copilot e ChatGPT foram usados como apoio em etapas específicas:

- Interpretação dos requisitos e organização das responsabilidades de páginas, componentes, schema e serviço.
- Apoio na implementação da validação do checkout e na estrutura dos tipos e do mock de pagamento.
- Criação e revisão dos testes unitários do mock, incluindo os estados de Pix, cartão, sucesso, cancelamento e falha.
- Revisão e redação da documentação do projeto e das limitações da integração.

As alterações foram revisadas comparando o comportamento descrito com o código e os requisitos. Nesta revisão, `npm test` passou com 8 testes, e `npm run lint` e `npm run build` também passaram. O projeto não tem testes automatizados de componentes ou de interface.

---

Desenvolvido para o desafio técnico de Front-end Júnior.

**Café & Afeto — Um café especial em cada detalhe.** ☕
