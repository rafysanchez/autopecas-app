import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { orders } from '../../mock/orders'
import { products } from '../../mock/products'
import { reports } from '../../mock/reports'
import { formatCurrency } from '../../utils/format'

export const AdminDashboard = () => {
  const revenueMonth = reports.revenueByMonth.at(-1)?.value ?? 0
  const totalOrders = orders.length
  const ticket = totalOrders ? revenueMonth / totalOrders : 0
  const lowStock = products.filter((p) => p.stock < 5).length

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <div className="grid stats">
        <div className="stat-card card">
          <p className="muted">Vendas (mês)</p>
          <h3>{formatCurrency(revenueMonth)}</h3>
          <small>Mock</small>
        </div>
        <div className="stat-card card">
          <p className="muted">Pedidos</p>
          <h3>{totalOrders}</h3>
          <small>Mock diário</small>
        </div>
        <div className="stat-card card">
          <p className="muted">Ticket médio</p>
          <h3>{formatCurrency(ticket)}</h3>
        </div>
        <div className="stat-card card">
          <p className="muted">Alertas de estoque</p>
          <h3>{lowStock}</h3>
          <small>Produtos abaixo de 5 un.</small>
        </div>
      </div>

      <div className="card">
        <h3>Faturamento por mês</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={reports.revenueByMonth}>
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} />
              <Bar dataKey="value" fill="#1f5bff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3>Pedidos por dia</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={reports.ordersByDay}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
