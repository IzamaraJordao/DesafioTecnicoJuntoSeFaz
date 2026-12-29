import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { ProductCard } from "../components/ProductCard";
import type { CartItem, Product } from "../data/product";

interface HomeProps {
  products: Product[];
  cartItems: CartItem[];
  onPurchase: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

const PRODUCTS_PER_PAGE = 6;

export function Home({ products, cartItems, onPurchase, onUpdateQuantity }: HomeProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(products.length / PRODUCTS_PER_PAGE));
  const visibleProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    document.getElementById("produtos")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main id="inicio" className="home-page">
      <section className="home-intro">
        <p className="eyebrow">ORIGEM, TEMPO E CUIDADO</p>
        <h1>
          Um intervalo
          <br />
          com mais <span>presença.</span>
        </h1>
        <p className="intro-copy">
          Cafés especiais, torrados em pequenos lotes para acompanhar os seus
          melhores momentos.
        </p>
        <a className="text-link" href="#produtos">
          Conheça o café <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>

      <section
        className="catalog-section"
        id="produtos"
        aria-labelledby="catalog-title"
      >
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">ESCOLHA DA CASA</p>
            <h2 id="catalog-title">Cafés para cada momento</h2>
          </div>
          <span>{String(products.length).padStart(2, "0")} CAFÉS</span>
        </div>
        <div className="catalog-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartQuantity={
                cartItems.find((item) => item.product.id === product.id)?.quantity ?? 0
              }
              onPurchase={() => onPurchase(product)}
              onUpdateQuantity={(quantity) => onUpdateQuantity(product.id, quantity)}
            />
          ))}
        </div>
        {pageCount > 1 && (
          <nav className="catalog-pagination" aria-label="Páginas de cafés">
            <button
              className="pagination-direction"
              type="button"
              aria-label="Página anterior"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <div className="pagination-pages">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    className="pagination-page"
                    type="button"
                    aria-label={`Página ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    onClick={() => goToPage(page)}
                  >
                    {String(page).padStart(2, "0")}
                  </button>
                ),
              )}
            </div>
            <button
              className="pagination-direction"
              type="button"
              aria-label="Próxima página"
              disabled={currentPage === pageCount}
              onClick={() => goToPage(currentPage + 1)}
            >
              <span>Próxima</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>

      <section className="origin-strip" aria-label="Origem do café">
        <span>01</span>
        <p>Da fazenda para a sua mesa, respeitando o tempo de cada grão.</p>
        <strong>SUL DE MINAS · BRASIL</strong>
      </section>
    </main>
  );
}
