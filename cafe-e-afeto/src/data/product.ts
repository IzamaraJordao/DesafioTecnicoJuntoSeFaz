import cafe01 from "../assets/cafe01.jpg";
import cafe02 from "../assets/cafe02.jpg";
import cafe03 from "../assets/cafe03.jpg";
import cafe04 from "../assets/cafe04.jpg";
import cafe05 from "../assets/cafe05.jpg";
import cafe06 from "../assets/cafe06.jpg";
import cafe07 from "../assets/cafe07.jpg";
import cafe08 from "../assets/cafe08.jpg";
import cafe09 from "../assets/cafe09.jpg";
import cafe10 from "../assets/cafe10.jpg";
import cafe11 from "../assets/cafe11.jpg";
import cafe12 from "../assets/cafe12.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  weight: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  origin: string;
  tastingNotes: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const products: Product[] = [
  {
    id: "cafe-especial-premium",
    name: "Café Especial Premium",
    description:
      "Uma xícara doce e equilibrada, com aroma de chocolate e finalização delicada.",
    weight: "250 g",
    price: 39.9,
    imageUrl: cafe01,
    imageAlt: "Café servido em uma xícara ao lado de grãos torrados",
    origin: "Sul de Minas",
    tastingNotes: "Cacau · frutas amarelas",
  },
  {
    id: "blend-do-cerrado",
    name: "Blend do Cerrado",
    description:
      "Um café encorpado e fácil de gostar, com doçura de caramelo e baixa acidez.",
    weight: "250 g",
    price: 34.9,
    imageUrl: cafe02,
    imageAlt: "Ambiente de cafeteria com cafés preparados na hora",
    origin: "Cerrado Mineiro",
    tastingNotes: "Caramelo · castanhas",
  },
  {
    id: "microlote-mantiqueira",
    name: "Microlote Mantiqueira",
    description:
      "Lote de altitude com aroma floral, corpo macio e uma doçura que permanece.",
    weight: "250 g",
    price: 48.9,
    imageUrl: cafe09,
    imageAlt: "Grãos de café selecionados para uma torra artesanal",
    origin: "Mantiqueira de Minas",
    tastingNotes: "Floral · mel",
  },
  {
    id: "cafe-da-mata",
    name: "Café da Mata",
    description:
      "Doçura marcante e corpo aveludado para acompanhar o café da manhã.",
    weight: "250 g",
    price: 36.9,
    imageUrl: cafe04,
    imageAlt: "Café coado servido em uma mesa de madeira",
    origin: "Matas de Minas",
    tastingNotes: "Frutas vermelhas · melaço",
  },
  {
    id: "espresso-da-casa",
    name: "Espresso da Casa",
    description:
      "Blend equilibrado, criado para um espresso intenso e cremoso.",
    weight: "250 g",
    price: 37.9,
    imageUrl: cafe10,
    imageAlt: "Espresso recém-extraído em uma xícara",
    origin: "Sul de Minas",
    tastingNotes: "Chocolate amargo · caramelo",
  },
  {
    id: "florada-do-caparao",
    name: "Florada do Caparaó",
    description:
      "Um café delicado de altitude, com aroma floral e acidez brilhante.",
    weight: "250 g",
    price: 52.9,
    imageUrl: cafe12,
    imageAlt: "Café especial preparado em método filtrado",
    origin: "Caparaó",
    tastingNotes: "Jasmim · cítricos",
  },
  {
    id: "bourbon-do-cerrado",
    name: "Bourbon do Cerrado",
    description:
      "Bourbon amarelo de doçura alta e finalização longa, ideal para coados.",
    weight: "250 g",
    price: 42.9,
    imageUrl: cafe05,
    imageAlt: "Grãos de café torrados em uma colher de madeira",
    origin: "Cerrado Mineiro",
    tastingNotes: "Rapadura · avelã",
  },
  {
    id: "descafeinado-natural",
    name: "Descafeinado Natural",
    description:
      "Todo o sabor de um bom café, com descafeinação natural e cuidadosa.",
    weight: "250 g",
    price: 39.9,
    imageUrl: cafe11,
    imageAlt: "Xícara de café preparada para servir",
    origin: "Sul de Minas",
    tastingNotes: "Chocolate · amêndoas",
  },
  {
    id: "cafe-cold-brew",
    name: "Blend Cold Brew",
    description:
      "Torra desenvolvida para extração gelada, doce e refrescante.",
    weight: "250 g",
    price: 32.9,
    imageUrl: cafe03,
    imageAlt: "Café gelado servido em um copo transparente",
    origin: "Alta Mogiana",
    tastingNotes: "Laranja · mel",
  },
  {
    id: "microlote-chapada",
    name: "Microlote Chapada",
    description:
      "Pequeno lote de perfil vibrante, com doçura limpa e aroma frutado.",
    weight: "250 g",
    price: 54.9,
    imageUrl: cafe08,
    imageAlt: "Cafeteria com cafés especiais preparados no balcão",
    origin: "Chapada Diamantina",
    tastingNotes: "Uva · chocolate branco",
  },
  {
    id: "organico-da-serra",
    name: "Orgânico da Serra",
    description:
      "Cultivo orgânico e torra cuidadosa em uma xícara doce e macia.",
    weight: "250 g",
    price: 45.9,
    imageUrl: cafe07,
    imageAlt: "Pacote de café orgânico acompanhado de grãos selecionados",
    origin: "Mantiqueira de Minas",
    tastingNotes: "Maçã · mel",
  },
  {
    id: "blend-aconchego",
    name: "Blend Aconchego",
    description:
      "Um café versátil e doce, pensado para acompanhar qualquer pausa.",
    weight: "250 g",
    price: 29.9,
    imageUrl: cafe06,
    imageAlt: "Café com leite servido em uma xícara clara",
    origin: "Sul de Minas",
    tastingNotes: "Caramelo · cacau",
  },
];

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount);
