import { Link, useNavigate } from 'react-router-dom'
import { ProductGrid } from '../components/ProductGrid'
import { SearchBar } from '../components/SearchBar'
import { products } from '../mock/products'

export const Home = () => {
  const navigate = useNavigate()
  const bestSellers = products.filter((p) => p.badges?.includes('Mais vendido'))
  const offers = products.filter((p) => p.badges?.includes('Oferta'))

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="pill">MVP mockado</p>
            <h1>Peças certas, rápido. Carros e motos em um só lugar.</h1>
            <p className="muted">
              Busque por código OEM, veículo ou categoria. Checkout transparente com cartão em até 5x ou Pix simulado.
            </p>
            <div className="hero__actions">
              <Link to="/veiculo" className="btn btn-primary">
                Buscar por veículo
              </Link>
              <Link to="/motos" className="btn btn-outline">
                Peças para motos
              </Link>
            </div>
            <div className="hero__search">
              <SearchBar placeholder="Busque por peça, código ou veículo" onSearch={(v) => navigate(`/carros?busca=${v}`)} />
            </div>
          </div>
          <div className="hero__card card">
            <p className="muted">Checkout simulado Mercado Pago</p>
            <h3>Pagamento transparente</h3>
            <ul>
              <li>Cartão de crédito em até 5x</li>
              <li>Pix com QR Code fake</li>
              <li>Retorno de sucesso/erro simulado</li>
            </ul>
            <Link to="/checkout" className="btn btn-primary" style={{ marginTop: '0.75rem' }}>
              Testar checkout
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section__header">
          <div>
            <p className="muted">Destaques</p>
            <h2>Mais vendidos</h2>
          </div>
          <Link to="/carros" className="btn btn-outline">
            Ver catálogo
          </Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      <section className="container section">
        <div className="section__header">
          <div>
            <p className="muted">Promoções</p>
            <h2>Ofertas especiais</h2>
          </div>
        </div>
        <ProductGrid products={offers} />
      </section>

      <section className="container section categories">
        <div className="card">
          <h3>Freio</h3>
          <p>Pastilhas, discos e kits completos.</p>
        </div>
        <div className="card">
          <h3>Motor</h3>
          <p>Filtros, velas e manutenção preventiva.</p>
        </div>
        <div className="card">
          <h3>Suspensão</h3>
          <p>Amortecedores e kits de reparo.</p>
        </div>
        <div className="card">
          <h3>Elétrica</h3>
          <p>Baterias, lâmpadas e chicotes.</p>
        </div>
      </section>
    </div>
  )
}
