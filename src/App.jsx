import { useEffect, useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuth, restoreAuth, signOut } from './features/auth/authSlice.js'
import { clearCart } from './features/cart/cartSlice.js'
import { supabase } from './lib/supabase.ts'
import { touchActivity } from './features/auth/authApi.ts'
import WelcomePage from './features/auth/WelcomePage.jsx'
import LoginModal from './features/auth/LoginModal.jsx'
import WorkspaceHeader from './app/WorkspaceHeader.jsx'
import BottomNavigation from './app/BottomNavigation.jsx'
import MoreDrawer from './app/MoreDrawer.jsx'
import CashRegisterModal from './features/cash/CashRegisterModal.jsx'
import CashSummary from './features/cash/CashSummary.jsx'
import POSDashboard from './features/orders/POSDashboard.jsx'
import OrderHistory from './features/orders/OrderHistory.jsx'
import SalesDashboard from './features/sales/SalesDashboard.jsx'
import { fetchMenu, resetMenu } from './features/menu/menuSlice.js'
import { refreshCash, resetCash } from './features/cash/cashSlice.js'
import {
  fetchActiveOrders,
  fetchOrderHistory,
  resetOrders,
} from './features/orders/ordersSlice.js'
import MenuManager from './features/menu/components/MenuManager.jsx'
import MenuPreview from './features/menu/components/MenuPreview.jsx'
import './app/Workspace.css'

/**
 * appMode:
 *  - 'welcome'  → página de propaganda (solo si no hay sesión)
 *  - 'store'    → catálogo público + carrito (invitado o autenticado)
 *  - 'workspace'→ área de administración completa
 */
function App() {
  const dispatch = useDispatch()
  const {
    status: authStatus,
    profile,
    displayName,
  } = useSelector((state) => state.auth)
  const user = useSelector((state) => state.auth.user)
  const cashOpen = useSelector((state) => state.cash.isCashOpen)
  const isAuthenticated = authStatus === 'authenticated'
  const isAdmin = profile?.role === 'admin'

  const [appMode, setAppMode] = useState('welcome')
  const [activeView, setActiveView] = useState('pos')
  const [cashModal, setCashModal] = useState(null)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [bootstrapped, setBootstrapped] = useState(false)

  // Restaurar sesión al montar
  useEffect(() => {
    dispatch(restoreAuth()).finally(() => setBootstrapped(true))
    if (!supabase) return undefined

    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') dispatch(clearAuth())
    })
    return () => data.subscription.unsubscribe()
  }, [dispatch])

  // Decidir modo inicial según sesión
  useEffect(() => {
    if (
      !bootstrapped ||
      authStatus === 'loading' ||
      authStatus === 'authenticating'
    ) {
      return
    }
    if (isAuthenticated) {
      // Con sesión válida → ir directo a la tienda (con icono de auth)
      setAppMode((current) => (current === 'welcome' ? 'store' : current))
    } else {
      setAppMode('welcome')
    }
  }, [bootstrapped, authStatus, isAuthenticated])

  // Cargar datos de menú siempre que se entre a tienda o workspace
  useEffect(() => {
    if (authStatus === 'unauthenticated') {
      // Invitados también necesitan el menú público
      if (appMode === 'store' || appMode === 'workspace') {
        dispatch(fetchMenu())
      }
      return
    }
    if (authStatus !== 'authenticated') return
    dispatch(fetchMenu())
    dispatch(fetchActiveOrders())
    dispatch(fetchOrderHistory())
    dispatch(refreshCash())
  }, [authStatus, dispatch, profile?.id, appMode])

  // Realtime del menú (solo autenticados con business_id)
  useEffect(() => {
    if (authStatus !== 'authenticated' || !supabase || !profile?.business_id) {
      return undefined
    }

    const channel = supabase
      .channel(`menu-sync:${profile.business_id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'menu_categories',
          filter: `business_id=eq.${profile.business_id}`,
        },
        () => dispatch(fetchMenu()),
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'menu_products',
          filter: `business_id=eq.${profile.business_id}`,
        },
        () => dispatch(fetchMenu()),
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [authStatus, dispatch, profile?.business_id])

  // Tracking de actividad (última interacción)
  const recordActivity = useCallback(() => {
    if (isAuthenticated) touchActivity()
  }, [isAuthenticated])

  useEffect(() => {
    if (!isAuthenticated) return undefined
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart']
    events.forEach((event) =>
      window.addEventListener(event, recordActivity, { passive: true }),
    )
    // Comprobar expiración cada minuto
    const interval = window.setInterval(() => {
      // restoreAuth ya limpia si está expirada
      dispatch(restoreAuth())
    }, 60_000)
    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, recordActivity),
      )
      window.clearInterval(interval)
    }
  }, [isAuthenticated, recordActivity, dispatch])

  const handleSignOut = async () => {
    await dispatch(signOut())
    dispatch(clearCart())
    dispatch(resetCash())
    dispatch(resetMenu())
    dispatch(resetOrders())
    setCashModal(null)
    setActiveView('pos')
    setAppMode('welcome')
    setIsMoreOpen(false)
  }

  const goToStore = () => {
    setAppMode('store')
    dispatch(fetchMenu())
  }

  const goToWorkspace = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true)
      return
    }
    setAppMode('workspace')
    setActiveView('pos')
  }

  // ---- Render ----

  if (!bootstrapped || authStatus === 'loading') {
    return (
      <main className="auth-loading" aria-label="Cargando sesión">
        <span className="button-spinner" />
      </main>
    )
  }

  // Página de bienvenida (solo sin sesión)
  if (appMode === 'welcome' && !isAuthenticated) {
    return (
      <>
        <WelcomePage
          onGoToStore={goToStore}
          onOpenAuth={() => setShowLoginModal(true)}
        />
        {showLoginModal && (
          <LoginModal
            onClose={() => setShowLoginModal(false)}
            onSuccess={() => {
              setAppMode('workspace')
              setActiveView('pos')
            }}
          />
        )}
      </>
    )
  }

  // Tienda pública (invitado o autenticado)
  if (appMode === 'store') {
    return (
      <div className="store-app">
        <header className="store-public-header">
          <div className="store-public-brand">
            <span className="store-public-mark">mesa.</span>
            {isAuthenticated && displayName && (
              <span className="store-welcome-text">
                Bienvenido, {displayName}
              </span>
            )}
          </div>
          <div className="store-public-actions">
            {isAuthenticated && isAdmin && (
              <button
                className="store-workspace-btn"
                onClick={goToWorkspace}
                type="button"
              >
                Panel de administración
              </button>
            )}
            {!isAuthenticated ? (
              <button
                aria-label="Autenticarse como administrador"
                className="store-auth-icon"
                onClick={() => setShowLoginModal(true)}
                type="button"
                title="Acceso de administrador"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>
            ) : (
              <button
                className="store-signout-btn"
                onClick={handleSignOut}
                type="button"
              >
                Cerrar sesión
              </button>
            )}
          </div>
        </header>

        <MenuPreview onOpenCart={() => {}} />

        {showLoginModal && (
          <LoginModal
            onClose={() => setShowLoginModal(false)}
            onSuccess={() => {
              // Tras login desde tienda, quedarse en tienda o ir a workspace
              setAppMode('workspace')
              setActiveView('pos')
            }}
          />
        )}
      </div>
    )
  }

  // Workspace de administración (solo autenticados)
  if (!isAuthenticated) {
    return (
      <>
        <WelcomePage
          onGoToStore={goToStore}
          onOpenAuth={() => setShowLoginModal(true)}
        />
        {showLoginModal && (
          <LoginModal
            onClose={() => setShowLoginModal(false)}
            onSuccess={() => {
              setAppMode('workspace')
              setActiveView('pos')
            }}
          />
        )}
      </>
    )
  }

  return (
    <div className="workspace-app">
      <WorkspaceHeader
        activeView={activeView}
        cashOpen={cashOpen}
        isAdmin={isAdmin}
        onCashClick={() => setCashModal(cashOpen ? 'summary' : 'open')}
        onMore={() => setIsMoreOpen(true)}
        onNavigate={setActiveView}
        onSignOut={handleSignOut}
        profile={profile}
        displayName={displayName}
        onGoToStore={() => setAppMode('store')}
      />
      {activeView === 'pos' && (
        <POSDashboard
          cashOpen={cashOpen}
          onOpenCash={() => setCashModal('open')}
        />
      )}
      {activeView === 'sales' && (
        <SalesDashboard onOpenHistory={() => setActiveView('history')} />
      )}
      {activeView === 'history' && <OrderHistory />}
      {activeView === 'menu' && isAdmin && <MenuManager />}
      {activeView === 'preview' && (
        <MenuPreview onOpenCart={() => setActiveView('pos')} />
      )}

      {cashModal === 'open' && (
        <CashRegisterModal
          onClose={() => setCashModal(null)}
          onOpened={() => setCashModal(null)}
        />
      )}
      {cashModal === 'summary' && cashOpen && (
        <CashSummary
          onClose={() => setCashModal(null)}
          onClosed={() => {
            setCashModal(null)
            setActiveView('pos')
          }}
        />
      )}
      <BottomNavigation
        activeView={activeView}
        isAdmin={isAdmin}
        onMore={() => setIsMoreOpen(true)}
        onNavigate={setActiveView}
      />
      {isMoreOpen && (
        <MoreDrawer
          onClose={() => setIsMoreOpen(false)}
          onNavigate={(view) => {
            if (view !== 'menu' || isAdmin) {
              setActiveView(view)
            }
          }}
          onSignOut={handleSignOut}
          profile={{ ...profile, email: user?.email }}
          displayName={displayName}
          onGoToStore={() => {
            setIsMoreOpen(false)
            setAppMode('store')
          }}
        />
      )}
    </div>
  )
}

export default App
