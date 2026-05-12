import { customers } from '../../mock/customers'

export const CustomersAdmin = () => (
  <div className="card">
    <div className="admin-card__header">
      <div>
        <p className="muted">Clientes mock</p>
        <h3>Base de clientes</h3>
      </div>
    </div>
    <div className="table">
      <div className="table__head">
        <span>Cliente</span>
        <span>Contato</span>
        <span>Pedidos</span>
        <span>Última compra</span>
      </div>
      {customers.map((c) => (
        <div key={c.id} className="table__row">
          <span>
            <strong>{c.name}</strong>
            <p className="muted">{c.email}</p>
          </span>
          <span>{c.phone}</span>
          <span>{c.totalOrders}</span>
          <span>{c.lastPurchase}</span>
        </div>
      ))}
    </div>
  </div>
)
