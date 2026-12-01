import { ArrowRight, LockKeyhole, Store, UtensilsCrossed } from 'lucide-react'
import './WelcomePage.css'

function WelcomePage({ onGoToStore, onOpenAuth }) {
  return (
    <main className="welcome-screen">
      <section className="welcome-hero" aria-label="Bienvenida">
        <div className="welcome-brand">
          <span className="welcome-brand-mark">
            <UtensilsCrossed size={22} />
          </span>
          <span className="welcome-brand-name">
            mesa<span>.</span>
          </span>
        </div>

        <div className="welcome-copy">
          <span className="welcome-eyebrow">RESTAURANTE · COCINA EN VIVO</span>
          <h1>
            Sabores que llegan
            <br />
            directo a tu mesa
          </h1>
          <p>
            Descubre nuestro menú, arma tu pedido y recíbelo sin filas. Cocina
            fresca, preparada al momento.
          </p>
        </div>

        <div className="welcome-actions">
          <button
            className="welcome-primary"
            onClick={onGoToStore}
            type="button"
          >
            <Store size={20} />
            Ir a la tienda
            <ArrowRight size={18} />
          </button>
          <button
            className="welcome-secondary"
            onClick={onOpenAuth}
            type="button"
          >
            <LockKeyhole size={16} />
            Acceso de administrador
          </button>
        </div>
      </section>

      <aside className="welcome-panel" aria-hidden="true">
        <div className="welcome-panel-content">
          <span className="welcome-panel-tag">HOY EN CARTA</span>
          <h2>Pedidos listos en minutos</h2>
          <ul>
            <li>Menú actualizado en tiempo real</li>
            <li>Personaliza cada plato</li>
            <li>Seguimiento del estado de tu orden</li>
          </ul>
        </div>
        <div className="welcome-panel-footer">
          <span>Hansel Rodriguez</span>
          <span>Cocina fresca · CUP</span>
        </div>
      </aside>
    </main>
  )
}

export default WelcomePage
