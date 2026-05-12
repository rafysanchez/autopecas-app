import { products } from '../../mock/products'
import { stockLabel } from '../../utils/format'

export const InventoryAdmin = () => (
  <div className="card">
    <div className="admin-card__header">
      <div>
        <p className="muted">Estoque mock</p>
        <h3>Nível de estoque</h3>
      </div>
    </div>
    <div className="table">
      <div className="table__head">
        <span>Produto</span>
        <span>Categoria</span>
        <span>Estoque</span>
        <span>Status</span>
      </div>
      {products.map((p) => {
        const stock = stockLabel(p.stock)
        return (
          <div key={p.id} className="table__row">
            <span>
              <strong>{p.name}</strong>
              <p className="muted">{p.code}</p>
            </span>
            <span>{p.category}</span>
            <span>{p.stock} un.</span>
            <span className={`badge badge-${stock.tone}`}>{stock.label}</span>
          </div>
        )
      })}
    </div>
  </div>
)
