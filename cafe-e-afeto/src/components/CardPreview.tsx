import { useState } from "react";

export function CardPreview() {
  const [cardholder, setCardholder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiration, setExpiration] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [showBack, setShowBack] = useState(false);

  const formattedNumber = cardNumber
    ? cardNumber.replace(/(.{4})/g, "$1 ").trim()
    : "•••• •••• •••• ••••";

  return (
    <section className="card-demo" aria-label="Prévia demonstrativa de cartão">
      <div
        className={`card-preview-scene${showBack ? " is-flipped" : ""}`}
        role="img"
        aria-label={
          showBack
            ? "Verso do cartão demonstrativo, com código de segurança oculto"
            : "Frente do cartão demonstrativo"
        }
      >
        <div className="card-preview-rotator" aria-hidden="true">
          <div className="card-preview-face card-preview-front">
            <div className="card-preview-topline">
              <span className="card-preview-chip" />
              <span className="card-preview-mark">C&amp;A</span>
            </div>
            <span className="card-preview-number">{formattedNumber}</span>
            <div className="card-preview-bottomline">
              <span>
                <small>PORTADOR</small>
                <strong>{cardholder.trim() || "SEU NOME"}</strong>
              </span>
              <span>
                <small>VALIDADE</small>
                <strong>{expiration || "MM/AA"}</strong>
              </span>
            </div>
          </div>
          <div className="card-preview-face card-preview-back">
            <div className="card-preview-stripe" />
            <div className="card-preview-signature">
              <span>ASSINATURA</span>
              <strong>••••••••••••••••••••</strong>
              <small>CVV</small>
              <b>{securityCode ? "•••" : "CVV"}</b>
            </div>
            <span className="card-preview-mark">C&amp;A</span>
          </div>
        </div>
      </div>

      <div className="card-demo-fields">
        <div className="field-group card-demo-wide">
          <label htmlFor="demo-cardholder">Nome no cartão demonstrativo</label>
          <input
            id="demo-cardholder"
            type="text"
            autoComplete="off"
            maxLength={28}
            placeholder="Ex.: ANA SOUZA"
            value={cardholder}
            onChange={(event) => setCardholder(event.target.value.toUpperCase())}
          />
        </div>
        <div className="field-group card-demo-wide">
          <label htmlFor="demo-card-number">Número demonstrativo</label>
          <input
            id="demo-card-number"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={19}
            placeholder="0000 0000 0000 0000"
            value={formattedNumber === "•••• •••• •••• ••••" ? "" : formattedNumber}
            onChange={(event) =>
              setCardNumber(event.target.value.replace(/\D/g, "").slice(0, 16))
            }
          />
        </div>
        <div className="field-group">
          <label htmlFor="demo-card-expiration">Validade fictícia</label>
          <input
            id="demo-card-expiration"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            placeholder="MM/AA"
            value={expiration}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
              setExpiration(digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);
            }}
          />
        </div>
        <div className="field-group">
          <label htmlFor="demo-card-cvv">CVV fictício</label>
          <input
            id="demo-card-cvv"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="•••"
            value={securityCode}
            onFocus={() => setShowBack(true)}
            onBlur={() => setShowBack(false)}
            onChange={(event) =>
              setSecurityCode(event.target.value.replace(/\D/g, "").slice(0, 4))
            }
          />
        </div>
      </div>
    </section>
  );
}
