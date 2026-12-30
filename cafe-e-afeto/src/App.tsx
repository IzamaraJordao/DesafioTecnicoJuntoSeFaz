import { useEffect, useState } from "react";

import { Checkout } from "./pages/Checkout";
import { Home } from "./pages/Home";
import { Header } from "./components/Header";
import { products, type CartItem, type Product } from "./data/product";
import "./App.css";

const cartStorageKey = "cafe-e-afeto-cart";

function loadCartItems(): CartItem[] {
  try {
    const storedValue = window.localStorage.getItem(cartStorageKey);
    if (!storedValue) return [];

    const storedItems: unknown = JSON.parse(storedValue);
    if (!Array.isArray(storedItems)) return [];

    return storedItems.flatMap((storedItem) => {
      if (typeof storedItem !== "object" || storedItem === null) return [];

      const { productId, quantity } = storedItem as Record<string, unknown>;
      const product = products.find((item) => item.id === productId);
      if (
        !product ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
      ) {
        return [];
      }

      return [{ product, quantity }];
    });
  } catch {
    return [];
  }
}

function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCartItems);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        cartStorageKey,
        JSON.stringify(
          cartItems.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        ),
      );
    } catch {
      // The cart still works for the current visit when browser storage is unavailable.
    }
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product.id === product.id,
      );

      if (!existingItem) {
        return [...currentItems, { product, quantity: 1 }];
      }

      return currentItems.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: Math.min(10, item.quantity + 1) }
          : item,
      );
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(10, Math.max(1, quantity)) }
          : item,
      ),
    );
  };

  const removeFromCart = (productId: string) => {
    const remainingItems = cartItems.filter(
      (item) => item.product.id !== productId,
    );
    setCartItems(remainingItems);
    if (remainingItems.length === 0) setIsCheckoutOpen(false);
  };

  return (
    <div className="app-shell">
      <Header
        isCheckoutOpen={isCheckoutOpen}
        cartCount={cartCount}
        onToggleCheckout={() => setIsCheckoutOpen((isOpen) => !isOpen)}
        onGoHome={() => setIsCheckoutOpen(false)}
      />

      {isCheckoutOpen ? (
        <Checkout
          items={cartItems}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeFromCart}
          onBack={() => setIsCheckoutOpen(false)}
        />
      ) : (
        <Home
          products={products}
          cartItems={cartItems}
          onPurchase={addToCart}
          onUpdateQuantity={updateCartQuantity}
        />
      )}

      <footer className="site-footer">
        <strong>Café &amp; Afeto</strong>
        <span>Nenhum pagamento real é realizado.</span>
      </footer>
    </div>
  );
}

export default App;
