import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";
import { formatCurrency, stockLabel } from "../utils/format";

type Props = { product: Product };

export const ProductCard = ({ product }: Props) => {
  const { addItem } = useCart();
  const stock = stockLabel(product.stock);

  return (
    <div className="product-card card">
      <Link to={`/produto/${product.id}`} className="product-card__image">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.badges?.length ? (
          <span className="pill">{product.badges[0]}</span>
        ) : null}
      </Link>
      <div className="product-card__body">
        <p className="muted">Código {product.code}</p>
        <h3>{product.name}</h3>
        <p className="muted">
          Compatível com{" "}
          {product.compatibleWith
            .map(
              (c) =>
                `${c.brand} ${c.model} (${c.years.slice(0, 2).join("/")}${c.years.length > 2 ? "+" : ""})`,
            )
            .join(", ")}
        </p>
        <div className="product-card__footer">
          <div>
            <strong>{formatCurrency(product.price)}</strong>
            <p className={`badge badge-${stock.tone}`}>{stock.label}</p>
          </div>
          <div className="product-card__actions">
            <Link to={`/produto/${product.id}`} className="btn btn-outline">
              Ver detalhes
            </Link>
            <button
              className="btn btn-primary"
              onClick={() => addItem(product, 1)}
            >
              Adicionar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
