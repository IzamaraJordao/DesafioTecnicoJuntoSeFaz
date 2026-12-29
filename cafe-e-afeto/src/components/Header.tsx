import { Coffee, ShoppingBag } from "lucide-react";

interface HeaderProps {
  isCheckoutOpen: boolean;
  cartCount: number;
  onToggleCheckout: () => void;
  onGoHome: () => void;
}

export function Header({
  isCheckoutOpen,
  cartCount,
  onToggleCheckout,
  onGoHome,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={onGoHome}>
        <span className="brand-mark" aria-hidden="true">
          <Coffee size={20} />
        </span>
        <span>
          Café <em>&amp;</em> Afeto
        </span>
      </a>
      <span className="header-note">CAFÉS ESPECIAIS · TORRA ARTESANAL</span>
      <button
        className="header-action"
        type="button"
        onClick={onToggleCheckout}
        disabled={!isCheckoutOpen && cartCount === 0}
        aria-label={
          isCheckoutOpen
            ? "Voltar à loja"
            : `Abrir sacola com ${cartCount} ${cartCount === 1 ? "item" : "itens"}`
        }
      >
        <ShoppingBag size={17} aria-hidden="true" />
        {isCheckoutOpen ? (
          "Voltar à loja"
        ) : (
          <>
            Sacola <span className="cart-count">{cartCount}</span>
          </>
        )}
      </button>
    </header>
  );
}
