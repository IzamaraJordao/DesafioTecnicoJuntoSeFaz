# Café & Afeto ☕

Loja demonstrativa de cafés especiais criada para o desafio técnico de Front-end Júnior. Inclui catálogo paginado, sacola e checkout responsivo com Pix e cartão em modo demonstrativo.

**Acessar a loja:** [cafeafeto.netlify.app](https://cafeafeto.netlify.app/)

## Requisitos e execução

- Node.js 20.19+ ou 22.12+ (ou versão superior compatível)
- npm

```bash
npm install
npm run dev
```

Para validar localmente:

```bash
npm test
npm run lint
npm run build
```

## O que a loja demonstra

- Catálogo de 12 cafés, com paginação, quantidades e remoção de itens na sacola. A sacola permanece no navegador após recarregar a página.
- Total calculado no navegador e formulário de checkout validado com React Hook Form e Zod.
- Seleção de Pix ou cartão e feedback local do início da solicitação.
- Layout responsivo para desktop e dispositivos móveis.

## Pagamento e integração

O gateway avaliado é a Juntos Se Faz Gateway API, descrita na [documentação oficial](https://www.juntosefaz.com.br/gateway/docs). A API documentada pede `Authorization: Bearer`. Não encontramos SDK JavaScript nem checkout hospedado documentados; chamadas diretas do browser esbarraram em CORS no ambiente avaliado. Como o desafio não permite backend próprio nem credenciais privadas no front-end, a aplicação não chama a API.

| Campo de entrega | Implementação |
| --- | --- |
| Gateway | Juntos Se Faz Gateway API (analisada, sem chamada pelo navegador) |
| Recurso client-side utilizado | Nenhum recurso oficial de pagamento; somente mock local documentado |

O mock local existe somente para demonstrar a experiência de checkout e não cobra nem aprova pagamentos:

1. A pessoa preenche nome, e-mail e escolhe Pix ou cartão.
2. O formulário valida os dados no navegador; erros aparecem junto aos campos.
3. Após o envio válido, o mock aguarda brevemente e apresenta “Pagamento iniciado”.
4. No Pix, mostra um código fictício identificado como simulado e não pagável.
5. Ao escolher cartão, aparece uma prévia visual: campos de demonstração atualizam o cartão e focar no CVV vira a prévia. Use apenas dados fictícios; esses campos não são validados, salvos nem enviados.
6. Depois de iniciar, a interface permite exibir cenários locais de conclusão, cancelamento e falha. Todos são identificados como demonstração; a conclusão não confirma pagamento. Falhas de validação aparecem como erros, nenhuma credencial é embutida e nenhuma chamada de rede é feita.

## Estrutura

```text
src/
├── assets/                     # Imagens dos produtos e da página inicial
├── components/                 # Cabeçalho e cartões de produto
├── data/                       # Catálogo e tipos dos produtos
├── pages/                      # Loja e checkout
├── schemas/                    # Validação do checkout
├── services/payment/           # Mock local do início de pagamento
├── App.tsx                     # Estado da sacola e composição das telas
└── App.css                     # Estilos da aplicação
test/                           # Testes do serviço de pagamento
```

## Testes e limites

`npm test` executa os testes unitários do mock: criação local de Pix e cartão, cenários demonstrativos, validação de dados e ausência de chamadas de rede. Não há teste automatizado de componente/interface. O projeto não possui backend, banco de dados, API hospedada ou Swagger UI.

## Uso de inteligência artificial

GitHub Copilot e ChatGPT apoiaram a organização inicial do projeto, a implementação da validação e do mock, a escrita de testes unitários e a redação da documentação. O código e os textos foram revisados comparando o comportamento com o escopo e conferindo que o mock não autoriza pagamentos nem faz chamadas de rede. Os testes do serviço, lint e build foram executados localmente; não há testes automatizados de interface.

---

Desenvolvido para o desafio técnico de Front-end Júnior.

**Café & Afeto — Um café especial em cada detalhe.** ☕
