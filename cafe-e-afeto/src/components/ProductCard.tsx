import { ArrowRight, Minus, Plus } from "lucide-react";

import { formatCurrency, type Product } from "../data/product";

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onPurchase: () => void;
  onUpdateQuantity: (quantity: number) => void;
}

export function ProductCard({
  product,
  cartQuantity,
  onPurchase,
  onUpdateQuantity,
}: ProductCardProps) {
  return (
    <article
      className="product-feature"
      aria-labelledby={`product-${product.id}`}
    >
      <div className="product-photo-wrap">
        <img
          className="product-photo"
          src={product.imageUrl}
          alt={product.imageAlt}
          loading="lazy"
        />
        <span className="photo-caption">{product.origin.toUpperCase()}</span>
      </div>
      <div className="product-details">
        <p className="eyebrow">TORRA ARTESANAL · 250 G</p>
        <h2 id={`product-${product.id}`}>{product.name}</h2>
        <p>{product.description}</p>
        <div className="product-meta" aria-label="Características do produto">
          <span>{product.weight}</span>
          <span>{product.tastingNotes}</span>
        </div>
        <div className="product-buy-row">
          <strong>
            {formatCurrency(product.price)} <small>por pacote</small>
          </strong>
          {cartQuantity > 0 ? (
            <div className="product-cart-stepper">
              <span>No carrinho</span>
              <div
                className="quantity-control"
                aria-label={`Quantidade de ${product.name} na sacola`}
              >
                <button
                  type="button"
                  aria-label={`Diminuir ${product.name}`}
                  disabled={cartQuantity <= 1}
                  onClick={() => onUpdateQuantity(cartQuantity - 1)}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <output aria-live="polite">{cartQuantity}</output>
                <button
                  type="button"
                  aria-label={`Aumentar ${product.name}`}
                  disabled={cartQuantity >= 10}
                  onClick={() => onUpdateQuantity(cartQuantity + 1)}
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <button className="primary-button" type="button" onClick={onPurchase}>
              Adicionar {product.name} à sacola <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
