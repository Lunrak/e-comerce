import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  ReceiptText,
  ShoppingBag,
  WalletCards,
} from 'lucide-react'

const currency = new Intl.NumberFormat('es-CU', {
  style: 'currency',
  currency: 'CUP',
  currencyDisplay: 'code',
  minimumFractionDigits: 2,
})
const dayFormatter = new Intl.DateTimeFormat('es-CU', { weekday: 'short' })

function SalesDashboard({ onOpenHistory }) {
  const orders = useSelector((state) => state.orders.history)
  const cash = useSelector((state) => state.cash)
  const [range, setRange] = useState('7')
  const days = Number(range)
  const now = new Date()
  const filteredOrders = useMemo(() => {
    const start = new Date()
    start.setDate(start.getDate() - days + 1)
    start.setHours(0, 0, 0, 0)
    return orders.filter(
      (order) => new Date(order.paidAt || order.createdAt) >= start,
    )
  }, [days, orders])
  const gross = filteredOrders.reduce((sum, order) => sum + order.total, 0)
  const cashSales = filteredOrders
    .filter((order) => order.paymentMethod === 'CASH')
    .reduce((sum, order) => sum + order.total, 0)
  const avg = filteredOrders.length ? gross / filteredOrders.length : 0
  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now)
    date.setDate(now.getDate() - 6 + index)
    date.setHours(0, 0, 0, 0)
    const next = new Date(date)
    next.setDate(date.getDate() + 1)
    const amount = filteredOrders
      .filter((order) => {
        const paid = new Date(order.paidAt || order.createdAt)
        return paid >= date && paid < next
      })
      .reduce((sum, order) => sum + order.total, 0)
    return { date, label: dayFormatter.format(date).replace('.', ''), amount }
  })
  const maximum = Math.max(...chartDays.map((day) => day.amount), 1)

  return (
    <main className="workspace-page sales-page" id="workspace">
      <div className="workspace-page-heading">
        <div>
          <span className="eyebrow">RESUMEN DEL NEGOCIO</span>
          <h1>Ventas</h1>
          <p>Un vistazo al ritmo de tu restaurante.</p>
        </div>
        <label className="sales-range">
          <CalendarDays size={15} />
          <select
            aria-label="Período de ventas"
            onChange={(event) => setRange(event.target.value)}
            value={range}
          >
            <option value="7">Últimos 7 días</option>
            <option value="30">Últimos 30 días</option>
            <option value="90">Últimos 90 días</option>
          </select>
        </label>
      </div>

      <section aria-label="Indicadores de ventas" className="sales-metrics">
        <article className="sales-metric sales-metric-featured">
          <span className="sales-metric-icon">
            <CircleDollarSign size={17} />
          </span>
          <span>Ventas del período</span>
          <strong>{currency.format(gross)}</strong>
          <small>
            <ArrowUpRight size={13} /> {filteredOrders.length} pedidos pagados
          </small>
        </article>
        <article className="sales-metric">
          <span className="sales-metric-icon">
            <ReceiptText size={17} />
          </span>
          <span>Pedidos</span>
          <strong>{filteredOrders.length}</strong>
          <small>
            <ArrowUpRight size={13} /> en el período
          </small>
        </article>
        <article className="sales-metric">
          <span className="sales-metric-icon">
            <ShoppingBag size={17} />
          </span>
          <span>Venta promedio</span>
          <strong>{currency.format(avg)}</strong>
          <small>
            <ArrowDownRight size={13} /> por pedido
          </small>
        </article>
        <article className="sales-metric">
          <span className="sales-metric-icon">
            <WalletCards size={17} />
          </span>
          <span>Pagos en efectivo</span>
          <strong>{currency.format(cashSales)}</strong>
          <small>
            <CircleDollarSign size={13} /> caja{' '}
            {cash.isCashOpen ? 'abierta' : 'cerrada'}
          </small>
        </article>
      </section>

      <div className="sales-content-grid">
        <section className="sales-chart-section">
          <div className="sales-section-heading">
            <div>
              <span className="eyebrow">TENDENCIA</span>
              <h2>Ventas por día</h2>
            </div>
            <span className="sales-period-tag">CUP · últimos 7 días</span>
          </div>
          <div
            aria-label="Gráfico de ventas diarias"
            className="sales-chart"
            role="img"
          >
            {chartDays.map((day) => (
              <div className="sales-chart-column" key={day.date.toISOString()}>
                <span className="sales-chart-value">
                  {day.amount > 0 ? Math.round(day.amount) : ''}
                </span>
                <div className="sales-chart-track">
                  <span
                    style={{
                      height: `${Math.max((day.amount / maximum) * 100, day.amount ? 8 : 2)}%`,
                    }}
                  />
                </div>
                <span className="sales-chart-day">{day.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="sales-recent-section">
          <div className="sales-section-heading">
            <div>
              <span className="eyebrow">ACTIVIDAD</span>
              <h2>Últimos pedidos</h2>
            </div>
            <button
              aria-label="Ver historial completo"
              className="sales-more-button"
              onClick={onOpenHistory}
              title="Ver historial"
            >
              <ChevronRight size={17} />
            </button>
          </div>
          <div className="sales-recent-list">
            {filteredOrders.slice(0, 5).map((order) => (
              <article className="sales-recent-row" key={order.id}>
                <span className="sales-recent-icon">
                  <ReceiptText size={15} />
                </span>
                <div>
                  <strong>Pedido #{order.id.slice(-4)}</strong>
                  <span>{order.customerName || 'Cliente de mostrador'}</span>
                </div>
                <b>{currency.format(order.total)}</b>
              </article>
            ))}
            {filteredOrders.length === 0 && (
              <p className="sales-no-orders">
                <Clock3 size={17} /> Las ventas pagadas aparecerán aquí.
              </p>
            )}
          </div>
          <button
            className="sales-history-link"
            onClick={onOpenHistory}
            type="button"
          >
            Abrir historial de pedidos <ChevronRight size={15} />
          </button>
        </section>
      </div>
    </main>
  )
}

export default SalesDashboard
