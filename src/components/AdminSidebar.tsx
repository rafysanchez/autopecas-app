import { NavLink } from 'react-router-dom'

const items = [
  { to: '/admin', label: 'Visão Geral' },
  { to: '/admin/produtos', label: 'Produtos' },
  { to: '/admin/pedidos', label: 'Pedidos' },
  { to: '/admin/clientes', label: 'Clientes' },
  { to: '/admin/estoque', label: 'Estoque' },
]

export const AdminSidebar = () => (
  <aside className="admin-sidebar">
    <h3>Dashboard</h3>
    <nav>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => (isActive ? 'admin-link is-active' : 'admin-link')}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
)
