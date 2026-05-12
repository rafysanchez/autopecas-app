import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/format'

type Props = { showCheckout?: boolean }

export const CartSummary = ({ showCheckout = true }: Props) => {
  const { totals } = useCart()

  return (
    <div className="card">
      <h3>Resumo</h3>
      <div className="summary-row">
        <span>Subtotal</span>
        <strong>{formatCurrency(totals.subtotal)}</strong>
      </div>
      <div className="summary-row">
        <span>Frete (mock)</span>
        <strong>{formatCurrency(totals.shipping)}</strong>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <strong>{formatCurrency(totals.total)}</strong>
      </div>
      {showCheckout && (
        <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
          Continuar para pagamento
        </Link>
      )}
    </div>
  )
}
