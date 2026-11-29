import { BarChart3, ClipboardList, Menu, UtensilsCrossed } from 'lucide-react'

const items = [
  { id: 'pos', label: 'Pedidos', Icon: ClipboardList },
  { id: 'sales', label: 'Ventas', Icon: BarChart3 },
  { id: 'menu', label: 'Menú', Icon: UtensilsCrossed },
  { id: 'more', label: 'Más', Icon: Menu },
]

function BottomNavigation({ activeView, isAdmin, onNavigate, onMore }) {
  return (
    <nav aria-label="Navegación principal" className="bottom-navigation">
      {items
        .filter((item) => item.id !== 'menu' || isAdmin)
        .map(({ id, label, Icon }) => (
          <button
            aria-current={activeView === id ? 'page' : undefined}
            className={activeView === id ? 'bottom-nav-active' : ''}
            key={id}
            onClick={() => (id === 'more' ? onMore() : onNavigate(id))}
            type="button"
          >
            <Icon size={19} strokeWidth={activeView === id ? 2.4 : 1.8} />
            <span>{label}</span>
          </button>
        ))}
    </nav>
  )
}

export default BottomNavigation
