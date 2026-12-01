import {
  BarChart3,
  Banknote,
  ClipboardList,
  LogOut,
  MoreHorizontal,
  UtensilsCrossed,
} from 'lucide-react'

const sections = [
  { id: 'pos', label: 'Pedidos PDV', Icon: ClipboardList },
  { id: 'sales', label: 'Ventas', Icon: BarChart3 },
  { id: 'menu', label: 'Menú', Icon: UtensilsCrossed },
]

function WorkspaceHeader({
  activeView,
  cashOpen,
  isAdmin,
  profile,
  displayName,
  onCashClick,
  onMore,
  onNavigate,
  onSignOut,
  onGoToStore,
}) {
  const greetingName =
    displayName || profile?.full_name || 'Equipo'

  return (
    <header className="topbar app-topbar">
      <a
        aria-label="Mesa, inicio"
        className="brand-lockup"
        href="#workspace"
        onClick={(event) => {
          event.preventDefault()
          onNavigate('pos')
        }}
      >
        <span className="brand-mark">
          <UtensilsCrossed size={19} strokeWidth={2.2} />
        </span>
        <span className="brand-name">
          mesa<span>.</span>
        </span>
        <span className="brand-divider" />
        <span className="brand-product">RESTAURANTE</span>
      </a>

      <div className="workspace-business-name">
        {greetingName ? `Bienvenido, ${greetingName}` : 'HANSEL RODRIGUEZ'}{' '}
        <span>·</span> LA HABANA
      </div>

      <nav aria-label="Secciones principales" className="workspace-nav">
        {sections
          .filter(({ id }) => id !== 'menu' || isAdmin)
          .map(({ id, label, Icon }) => (
            <button
              aria-current={activeView === id ? 'page' : undefined}
              className={activeView === id ? 'workspace-nav-active' : ''}
              key={id}
              onClick={() => onNavigate(id)}
              type="button"
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        <button aria-label="Más secciones" onClick={onMore} type="button">
          <MoreHorizontal size={18} />
          <span>Más</span>
        </button>
      </nav>

      <div className="topbar-right">
        {typeof onGoToStore === 'function' && (
          <button
            className="cash-top-action"
            onClick={onGoToStore}
            type="button"
            title="Ir a la tienda pública"
          >
            <span>Tienda</span>
          </button>
        )}
        <span
          className={`header-register-status ${cashOpen ? 'register-status-open' : ''}`}
        >
          <i />
          {cashOpen ? 'Caja abierta' : 'Caja cerrada'}
        </span>
        <button
          aria-label={cashOpen ? 'Ver resumen de caja' : 'Abrir caja'}
          className={`cash-top-action ${cashOpen ? 'cash-top-open' : 'cash-top-closed'}`}
          onClick={onCashClick}
          type="button"
        >
          <Banknote size={16} />
          <span>{cashOpen ? 'Caja' : 'Abrir caja'}</span>
        </button>
        <div className="store-switcher">
          <span className="store-avatar">
            {(greetingName || 'HR').slice(0, 1).toUpperCase()}
          </span>
          <span>{greetingName}</span>
        </div>
        <button
          aria-label="Cerrar sesión"
          className="topbar-profile"
          onClick={onSignOut}
          title="Cerrar sesión"
          type="button"
        >
          <LogOut size={15} />
        </button>
      </div>
    </header>
  )
}

export default WorkspaceHeader
