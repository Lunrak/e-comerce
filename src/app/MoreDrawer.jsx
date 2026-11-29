import {
  ArrowUpRight,
  BarChart3,
  BookOpenText,
  CookingPot,
  History,
  PackageSearch,
  Settings2,
  Store,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import './MoreDrawer.css'

const options = [
  {
    id: 'preview',
    label: 'Vista previa del menú',
    detail: 'Vista del cliente',
    Icon: Store,
  },
  {
    id: 'history',
    label: 'Historial de pedidos',
    detail: 'Ventas pagadas',
    Icon: History,
  },
  {
    id: 'sales',
    label: 'Resumen de ventas',
    detail: 'Rendimiento del negocio',
    Icon: BarChart3,
  },
]
const upcoming = [
  { label: 'Cocina', Icon: CookingPot },
  { label: 'Inventario', Icon: PackageSearch },
  { label: 'Ajustes', Icon: Settings2 },
]

function MoreDrawer({ profile, onClose, onNavigate, onSignOut }) {
  const navigate = (view) => {
    onNavigate(view)
    onClose()
  }

  return (
    <div className="more-overlay" onMouseDown={onClose}>
      <aside
        aria-label="Más secciones"
        className="more-drawer"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="more-drawer-header">
          <span className="brand-mark">
            <UtensilsCrossed size={18} />
          </span>
          <div>
            <strong>Más opciones</strong>
            <span>RESTAURANTE</span>
          </div>
          <button
            aria-label="Cerrar menú"
            className="more-close"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </header>
        <div className="more-user">
          <span className="more-user-avatar">
            {(profile?.full_name || 'HR').slice(0, 1).toUpperCase()}
          </span>
          <div>
            <strong>{profile?.full_name || 'Hansel Rodriguez'}</strong>
            <span>
              {profile?.role === 'admin' ? 'Administrador' : 'Caja'} ·{' '}
              {profile?.email || 'Modo local'}
            </span>
          </div>
        </div>
        <span className="more-section-label">OPERACIÓN</span>
        <nav className="more-links">
          {options.map(({ id, label, detail, Icon }) => (
            <button key={id} onClick={() => navigate(id)} type="button">
              <span className="more-link-icon">
                <Icon size={17} />
              </span>
              <span className="more-link-copy">
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
              <ArrowUpRight size={15} />
            </button>
          ))}
        </nav>
        <span className="more-section-label more-coming-label">MÓDULOS</span>
        <div className="more-upcoming-list">
          {upcoming.map(({ label, Icon }) => (
            <div key={label}>
              <Icon size={16} />
              <span>{label}</span>
              <span className="coming-soon">PRÓXIMAMENTE</span>
            </div>
          ))}
        </div>
        <div className="more-drawer-bottom">
          <div className="more-help">
            <BookOpenText size={16} />
            <span>Centro de ayuda</span>
          </div>
          <button className="more-signout" onClick={onSignOut} type="button">
            Cerrar sesión
          </button>
        </div>
      </aside>
    </div>
  )
}

export default MoreDrawer
