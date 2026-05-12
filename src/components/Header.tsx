import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const navItems = [
  { to: '/', label: 'Início' },
  { to: '/carros', label: 'Peças para Carros' },
  { to: '/motos', label: 'Peças para Motos' },
  { to: '/veiculo', label: 'Busca por Veículo' },
  { to: '/contato', label: 'Contato' },
]

export const Header = () => {
  const { items } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">
          <span className="logo__icon">⚡</span>
          <div>
            <strong>AutoPeças</strong>
            <small>Carros &amp; Motos</small>
          </div>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav__item is-active' : 'nav__item')}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/carrinho" className="nav__cta" onClick={() => setOpen(false)}>
            Carrinho ({items.reduce((acc, cur) => acc + cur.quantity, 0)})
          </Link>
        </nav>

        <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
