
import { useState } from "react";
import { Coffee, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import "./App.css";

function App() {
  const [checkout, setCheckout] = useState(false);

  return (
    <main>
      <header className="header">
        <div className="brand">
          <Coffee size={28} />
          <span>Café & Afeto</span>
        </div>

        <span className="header-label">CAFÉS ESPECIAIS</span>
        <ShoppingBag size={22} />
      </header>

      {!checkout ? (
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">UM CAFÉ, UMA EXPERIÊNCIA</span>

            <h1>
              Seu momento especial começa com um bom café.
            </h1>

            <p>
              Descubra cafés selecionados, aromas marcantes
              e sabores que transformam pequenos momentos.
            </p>

            <button onClick={() => setCheckout(true)}>
              Comprar agora <ArrowRight size={18} />
            </button>

            <div className="security">
              <ShieldCheck size={18} />
              Ambiente de compra demonstrativo
            </div>
          </div>

          <div className="product">
            <div className="coffee-image">☕</div>
            <span className="product-tag">MAIS VENDIDO</span>
            <h2>Café Especial Premium</h2>
            <p>Grãos selecionados · 250g</p>
            <strong>R$ 39,90</strong>
          </div>
        </section>
      ) : (
        <section className="checkout">
          <button
            className="back-button"
            onClick={() => setCheckout(false)}
          >
            ← Voltar à loja
          </button>

          <h1>Finalizar pedido</h1>
          <p>Preencha seus dados para continuar.</p>

          <form onSubmit={(event) => event.preventDefault()}>
            <label>Nome completo</label>
            <input required placeholder="Seu nome" />

            <label>E-mail</label>
            <input
              required
              type="email"
              placeholder="seu@email.com"
            />

            <div className="order">
              <span>Café Especial Premium</span>
              <strong>R$ 39,90</strong>
            </div>

            <button type="submit">
              Continuar para pagamento
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="security">
            <ShieldCheck size={18} />
            Pagamento em ambiente de testes
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
