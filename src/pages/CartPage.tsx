import { Link } from 'react-router-dom'
import { CartSummary } from '../components/CartSummary'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/format'

export const CartPage = () => {
  const { items, updateQuantity, removeItem } = useCart()

  return (
    <div className="container section">
      <div className="section__header">
        <div>
          <p className="muted">Carrinho</p>
          <h2>Revisar itens</h2>
        </div>
      </div>
      <div className="cart-grid">
        <div className="card">
          {items.length === 0 ? (
            <p>
              Carrinho vazio. <Link to="/">Voltar para a loja</Link>
            </p>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="cart-row">
                <div>
                  <strong>{item.product.name}</strong>
                  <p className="muted">{item.product.code}</p>
                  <p>{formatCurrency(item.product.price)}</p>
                </div>
                <div className="cart-actions">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product.id, Number(e.target.value))}
                    style={{ width: 70 }}
                  />
                  <button className="btn btn-outline" onClick={() => removeItem(item.product.id)}>
                    Remover
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <CartSummary />
      </div>
    </div>
  )
}
