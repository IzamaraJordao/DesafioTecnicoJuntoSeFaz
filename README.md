# Café & Afeto ☕

Loja demonstrativa de cafés especiais criada para o desafio técnico de Front-end Júnior. O projeto reúne catálogo paginado, sacola e checkout responsivo com Pix e cartão em modo demonstrativo.

**Acessar a loja:** [cafeafeto.netlify.app](https://cafeafeto.netlify.app/)

## Requisitos e execução

- Node.js 20.19+ ou 22.12+ (ou versão superior compatível)
- npm

Na raiz do repositório, execute:

```bash
cd cafe-e-afeto
npm install
npm run dev
```

Para validar localmente, dentro da pasta `cafe-e-afeto`:

```bash
npm test
npm run lint
npm run build
```

## Funcionalidades

- Catálogo de 12 cafés especiais, com seis produtos por página.
- Adição à sacola, alteração de quantidades e remoção de produtos. A sacola permanece no navegador após recarregar a página.
- Cálculo do total do pedido no navegador.
- Checkout responsivo com validação de nome, e-mail e método de pagamento usando React Hook Form e Zod.
- Seleção demonstrativa de Pix ou cartão.
- Interface adaptada a desktop e dispositivos móveis.

## Pagamento e integração

O gateway avaliado é a Juntos Se Faz Gateway API, descrita na [documentação oficial](https://www.juntosefaz.com.br/gateway/docs). A API documentada exige `Authorization: Bearer`. Não encontramos SDK JavaScript nem checkout hospedado documentados; chamadas diretas do navegador esbarraram em CORS no ambiente avaliado. Como o desafio não permite backend próprio nem credenciais privadas no front-end, a aplicação não chama a API.

| Campo de entrega | Implementação |
| --- | --- |
| Gateway | Juntos Se Faz Gateway API (analisada, sem chamada pelo navegador) |
| Recurso client-side utilizado | Nenhum recurso oficial de pagamento; somente mock local documentado |

O mock local demonstra a experiência de checkout, sem cobrança ou aprovação de pagamento:

1. A pessoa informa nome, e-mail e escolhe Pix ou cartão.
2. O formulário valida os dados no navegador e mostra mensagens junto aos campos quando há erros.
3. Após um envio válido, o mock aguarda brevemente e apresenta “Pagamento iniciado”.
4. No Pix, aparece um código fictício, marcado como simulado e não pagável.
5. Ao escolher cartão, aparece uma prévia visual: campos de demonstração atualizam o cartão e focar no CVV vira a prévia. Use apenas dados fictícios; esses campos não são validados, salvos nem enviados.
6. Depois de iniciar, é possível exibir cenários locais de conclusão, cancelamento e falha. Todos são marcados como demonstração; a conclusão não significa que o pagamento foi aprovado. O projeto não usa credenciais nem faz chamadas de rede.

## Estrutura do projeto

```text
cafe-e-afeto/
├── public/                     # Arquivos públicos e ícone da loja
├── src/
│   ├── assets/                 # Imagens dos produtos e da página inicial
│   ├── components/             # Cabeçalho e cartões de produto
│   ├── data/                   # Catálogo e tipos dos produtos
│   ├── pages/                  # Loja e checkout
│   ├── schemas/                # Validação do checkout
│   ├── services/payment/       # Mock local do início de pagamento
│   ├── App.tsx                 # Estado da sacola e composição das telas
│   └── App.css                 # Estilos da aplicação
├── test/                       # Testes do mock e validação do checkout
├── package.json
└── README.md
```

## Testes e limites

`npm test` executa testes unitários do mock e da validação do checkout: criação local de Pix e cartão, cenários demonstrativos, validação de dados e ausência de chamadas de rede. Não há teste automatizado de componente/interface. O projeto não possui backend, banco de dados, API hospedada ou Swagger UI.

## Uso de inteligência artificial

GitHub Copilot e ChatGPT apoiaram a organização inicial do projeto, a implementação da validação e do mock, a escrita de testes unitários e a redação da documentação. O código e os textos foram revisados comparando o comportamento com o escopo e verificando que o mock não aprova pagamentos nem faz chamadas de rede. Os testes do serviço e da validação, o lint e o build foram executados localmente; não há testes automatizados de interface.

---

Desenvolvido para o desafio técnico de Front-end Júnior.

**Café & Afeto — Um café especial em cada detalhe.** ☕
