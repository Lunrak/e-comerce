import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Search, ShoppingBag, Store, X } from 'lucide-react'
import { addCartProduct } from '../../cart/cartSlice.js'
import './MenuPreview.css'

const currency = new Intl.NumberFormat('es-CU', {
  style: 'currency',
  currency: 'CUP',
  currencyDisplay: 'code',
  minimumFractionDigits: 2,
})
const finalPrice = (product) => product.discountPrice ?? product.price
const itemId = () =>
  `preview-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

function ProductDetail({ product, onClose, onAdd }) {
  const [selectedIds, setSelectedIds] = useState([])
  const [quantity, setQuantity] = useState(1)
  const selectedModifiers = (product.modifiers ?? [])
    .flatMap((group) => group.options)
    .filter((option) => selectedIds.includes(option.id))
  const requiredReady = (product.modifiers ?? [])
    .filter((group) => group.required)
    .every((group) =>
      group.options.some((option) => selectedIds.includes(option.id)),
    )
  const total =
    (finalPrice(product) +
      selectedModifiers.reduce(
        (sum, option) => sum + option.priceAdjustment,
        0,
      )) *
    quantity

  return (
    <div
      className="overlay-layer customer-detail-overlay"
      onMouseDown={onClose}
    >
      <section
        aria-label={`Detalles de ${product.name}`}
        aria-modal="true"
        className="customer-product-dialog"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Cerrar detalles"
          className="customer-dialog-close"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>
        {product.image && (
          <img
            alt={product.name}
            className="customer-detail-image"
            src={product.image}
          />
        )}
        <div className="customer-detail-content">
          <span className="customer-kicker">
            RECIÉN HECHO · DE NUESTRA COCINA
          </span>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <div className="customer-detail-price">
            <strong>{currency.format(finalPrice(product))}</strong>
            {product.discountPrice && (
              <>
                <span>{currency.format(product.price)}</span>
                <b>OFERTA</b>
              </>
            )}
          </div>
          {(product.modifiers ?? []).map((group) => (
            <fieldset className="customer-modifier-group" key={group.id}>
              <legend>
                {group.name}
                <span>{group.required ? 'Elige una opción' : 'Opcional'}</span>
              </legend>
              {group.options.map((option) => {
                const checked = selectedIds.includes(option.id)
                return (
                  <label key={option.id}>
                    <input
                      checked={checked}
                      name={group.id}
                      onChange={() =>
                        setSelectedIds((current) =>
                          group.required
                            ? [
                                ...current.filter(
                                  (id) =>
                                    !group.options.some(
                                      (entry) => entry.id === id,
                                    ),
                                ),
                                option.id,
                              ]
                            : checked
                              ? current.filter((id) => id !== option.id)
                              : [...current, option.id],
                        )
                      }
                      type={group.required ? 'radio' : 'checkbox'}
                    />
                    <span>{option.name}</span>
                    {option.priceAdjustment > 0 && (
                      <b>+ {currency.format(option.priceAdjustment)}</b>
                    )}
                  </label>
                )
              })}
            </fieldset>
          ))}
          <div className="customer-detail-footer">
            <div className="customer-quantity">
              <button
                aria-label="Restar cantidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => value - 1)}
                type="button"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Sumar cantidad"
                onClick={() => setQuantity((value) => value + 1)}
                type="button"
              >
                +
              </button>
            </div>
            <button
              className="customer-add-button"
              disabled={!requiredReady}
              onClick={() => onAdd(product, selectedModifiers, quantity)}
              type="button"
            >
              <ShoppingBag size={16} /> Agregar · {currency.format(total)}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

function MenuPreview({ onOpenCart }) {
  const dispatch = useDispatch()
  const { categories, products, status } = useSelector((state) => state.menu)
  const cartItems = useSelector((state) => state.cart.items)
  const [categoryId, setCategoryId] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const publicCategories = categories.filter((category) => category.isVisible)
  const displayProducts = useMemo(
    () =>
      products.filter((product) => {
        if (!product.isVisible) return false
        if (
          !publicCategories.some(
            (category) => category.id === product.categoryId,
          )
        )
          return false
        if (categoryId !== 'all' && product.categoryId !== categoryId)
          return false
        return `${product.name} ${product.description}`
          .toLocaleLowerCase()
          .includes(search.trim().toLocaleLowerCase())
      }),
    [categoryId, products, publicCategories, search],
  )

  const addToCart = (product, modifiers, quantity) => {
    for (let count = 0; count < quantity; count += 1) {
      dispatch(addCartProduct({ product, modifiers, itemId: itemId() }))
    }
    setSelectedProduct(null)
  }

  return (
    <main className="customer-menu-page" id="workspace">
      <div className="customer-preview-toolbar">
        <div>
          <span className="eyebrow">VISTA CLIENTE</span>
          <h1>Tu menú público</h1>
        </div>
        <span className="customer-preview-status">
          <span /> Vista previa activa
        </span>
      </div>
      <section
        className="customer-phone-shell"
        aria-label="Vista previa del menú del restaurante"
      >
        <header className="customer-promo-bar">
          <span>¡Gana puntos y recompensas en cada visita!</span>
          <button aria-label="Perfil del cliente" type="button">
            <Store size={15} />
          </button>
        </header>
        <div className="customer-store-hero">
          <span className="customer-open-tag">
            <span /> Abierto
          </span>
          <div className="customer-store-brand">
            <span className="customer-store-mark">
              <Store size={23} />
            </span>
            <div>
              <span>RESTAURANTE</span>
              <h2>Hansel Rodriguez</h2>
              <p>Cocina fresca, hecha para compartir.</p>
            </div>
          </div>
          <div className="customer-store-meta">
            <span>
              ★ 4.9 <small>(120 reseñas)</small>
            </span>
            <span>·</span>
            <span>20–35 min</span>
            <span>·</span>
            <span>Desde 150 CUP</span>
          </div>
        </div>
        <div className="customer-menu-tools">
          <label className="customer-search">
            <Search size={16} />
            <input
              aria-label="Buscar en el menú público"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="¿Qué se te antoja?"
              value={search}
            />
          </label>
          <button
            aria-label={`Abrir pedido, ${cartCount} productos`}
            className="customer-cart-button"
            onClick={onOpenCart}
            title="Continuar con este pedido"
            type="button"
          >
            <ShoppingBag size={17} />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
        <nav
          aria-label="Categorías del menú público"
          className="customer-category-tabs"
        >
          <button
            aria-pressed={categoryId === 'all'}
            className={categoryId === 'all' ? 'customer-tab-active' : ''}
            onClick={() => setCategoryId('all')}
            type="button"
          >
            Todo
          </button>
          {publicCategories.map((category) => (
            <button
              aria-pressed={categoryId === category.id}
              className={
                categoryId === category.id ? 'customer-tab-active' : ''
              }
              key={category.id}
              onClick={() => setCategoryId(category.id)}
              type="button"
            >
              {category.name}
            </button>
          ))}
        </nav>
        <div className="customer-products-grid">
          {status === 'loading' && (
            <p className="customer-menu-empty">Preparando el menú…</p>
          )}
          {status === 'succeeded' &&
            displayProducts.map((product) => (
              <article className="customer-product-card" key={product.id}>
                <button
                  aria-label={`Ver ${product.name}`}
                  className="customer-product-image-button"
                  onClick={() => setSelectedProduct(product)}
                  type="button"
                >
                  {product.image ? (
                    <img alt="" loading="lazy" src={product.image} />
                  ) : (
                    <span className="customer-image-placeholder">
                      <Store size={22} />
                    </span>
                  )}
                  <span className="customer-product-plus">
                    <Plus size={19} />
                  </span>
                </button>
                <div className="customer-product-info">
                  <div className="customer-product-price">
                    <strong>{currency.format(finalPrice(product))}</strong>
                    {product.discountPrice && (
                      <span>{currency.format(product.price)}</span>
                    )}
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </article>
            ))}
          {status === 'succeeded' && displayProducts.length === 0 && (
            <p className="customer-menu-empty">
              No encontramos productos con esa búsqueda.
            </p>
          )}
        </div>
      </section>
      {selectedProduct && (
        <ProductDetail
          onAdd={addToCart}
          onClose={() => setSelectedProduct(null)}
          product={selectedProduct}
        />
      )}
    </main>
  )
}

export default MenuPreview
