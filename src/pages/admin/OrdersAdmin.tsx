import { useState } from "react";
import { customers } from "../../mock/customers";
import { orders as seedOrders } from "../../mock/orders";
import { products } from "../../mock/products";
import type { Order } from "../../types";
import { formatCurrency } from "../../utils/format";

const statusOptions: Order["status"][] = [
  "Recebido",
  "Em separacao",
  "Enviado",
  "Concluido",
];

export const OrdersAdmin = () => {
  const [orders, setOrders] = useState(seedOrders);

  const updateStatus = (id: string, status: Order["status"]) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <div className="card">
      <div className="admin-card__header">
        <div>
          <p className="muted">Pedidos mock</p>
          <h3>Controle de pedidos</h3>
        </div>
      </div>
      <div className="table">
        <div className="table__head">
          <span>Pedido</span>
          <span>Cliente</span>
          <span>Pagamento</span>
          <span>Total</span>
          <span>Status</span>
        </div>
        {orders.map((order) => {
          const customer = customers.find((c) => c.id === order.customerId);
          return (
            <div key={order.id} className="table__row">
              <span>
                <strong>#{order.id}</strong>
                <p className="muted">{order.createdAt}</p>
              </span>
              <span>
                {customer?.name}
                <p className="muted">{customer?.email}</p>
              </span>
              <span>
                {order.paymentMethod === "cartao" ? "Cartão 5x" : "Pix"}
              </span>
              <span>{formatCurrency(order.total)}</span>
              <span>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateStatus(order.id, e.target.value as Order["status"])
                  }
                >
                  {statusOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </span>
              <span className="muted">
                {order.items
                  .map((item) => {
                    const product = products.find(
                      (p) => p.id === item.productId,
                    );
                    return `${item.quantity}x ${product?.name}`;
                  })
                  .join(", ")}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
