import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../mock/products'
import { formatCurrency, stockLabel } from '../utils/format'

export const ProductDetail = () => {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const navigate = useNavigate()

  if (!product) return <div className="container section">Produto não encontrado.</div>

  const stock = stockLabel(product.stock)

  const handleAdd = () => {
    addItem(product, qty)
    navigate('/carrinho')
  }

  return (
    <div className="container section">
      <div className="product-detail card">
        <div className="product-detail__gallery">
          {product.images.map((img) => (
            <img key={img} src={img} alt={product.name} />
          ))}
        </div>
        <div className="product-detail__info">
          <p className="pill">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="muted">Código OEM {product.code}</p>
          <h3>{formatCurrency(product.price)}</h3>
          <p className={`badge badge-${stock.tone}`}>{stock.label}</p>
          <p>{product.description}</p>
          <div className="compat">
            <strong>Compatível com:</strong>
            <ul>
              {product.compatibleWith.map((c) => (
                <li key={`${c.brand}-${c.model}`}>
                  {c.brand} {c.model} • {c.years.join('/')}
                </li>
              ))}
            </ul>
          </div>
          <div className="product-detail__actions">
            <label>Quantidade</label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ maxWidth: 100 }}
            />
            <button className="btn btn-primary" onClick={handleAdd}>
              Adicionar ao carrinho
            </button>
            <Link to="/carrinho" className="btn btn-outline">
              Ver carrinho
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
