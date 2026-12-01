const STORAGE_KEY = 'mesa:restaurant-demo:v2'

/** Inventario base (como si el local llevara ~4 meses operando) */
const baseCategories = [
  { id: 'cat-featured', name: 'Destacados', isVisible: true, sortOrder: 0 },
  { id: 'cat-main', name: 'Platos', isVisible: true, sortOrder: 1 },
  { id: 'cat-sides', name: 'Acompañamientos', isVisible: true, sortOrder: 2 },
  { id: 'cat-desserts', name: 'Postres', isVisible: true, sortOrder: 3 },
  { id: 'cat-drinks', name: 'Bebidas', isVisible: true, sortOrder: 4 },
]

const baseProducts = [
  {
    id: 'product-burger',
    categoryId: 'cat-featured',
    name: 'Hamburguesa de la casa',
    description: 'Res a la parrilla, cheddar madurado y salsa de la casa.',
    price: 520,
    discountPrice: 470,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 24,
    modifiers: [
      {
        id: 'group-meat',
        name: 'Término de la carne',
        required: true,
        options: [
          { id: 'meat-medium', name: 'Medio', priceAdjustment: 0 },
          { id: 'meat-well', name: 'Bien cocida', priceAdjustment: 0 },
        ],
      },
      {
        id: 'group-extras',
        name: 'Agrega algo más',
        required: false,
        options: [
          { id: 'extra-cheese', name: 'Queso extra', priceAdjustment: 55 },
          { id: 'extra-bacon', name: 'Tocineta', priceAdjustment: 80 },
        ],
      },
    ],
  },
  {
    id: 'product-club',
    categoryId: 'cat-featured',
    name: 'Sándwich club',
    description: 'Pollo, tocineta, huevo y mayonesa de ajo.',
    price: 410,
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 15,
    modifiers: [],
  },
  {
    id: 'product-pasta',
    categoryId: 'cat-main',
    name: 'Pasta al pomodoro',
    description: 'Tomate rostizado, albahaca fresca y parmesano.',
    price: 390,
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: false,
    stock: 0,
    modifiers: [],
  },
  {
    id: 'product-pizza',
    categoryId: 'cat-main',
    name: 'Pizza margarita',
    description: 'Mozzarella, tomate San Marzano y albahaca.',
    price: 480,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 12,
    modifiers: [],
  },
  {
    id: 'product-rice',
    categoryId: 'cat-main',
    name: 'Arroz con pollo',
    description: 'Receta casera con sofrito y pimientos.',
    price: 360,
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 20,
    modifiers: [],
  },
  {
    id: 'product-fish',
    categoryId: 'cat-main',
    name: 'Pescado a la plancha',
    description: 'Filete del día con limón y hierbas.',
    price: 580,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 8,
    modifiers: [],
  },
  {
    id: 'product-fries',
    categoryId: 'cat-sides',
    name: 'Papas fritas',
    description: 'Corte grueso, sal marina.',
    price: 180,
    isVisible: true,
    trackStock: true,
    stock: 40,
    modifiers: [],
  },
  {
    id: 'product-salad',
    categoryId: 'cat-sides',
    name: 'Ensalada de la casa',
    description: 'Hojas verdes, tomate cherry y vinagreta.',
    price: 220,
    isVisible: true,
    trackStock: false,
    stock: 0,
    modifiers: [],
  },
  {
    id: 'product-cake',
    categoryId: 'cat-desserts',
    name: 'Cheesecake de frutos rojos',
    description: 'Porción cremosa con coulis de temporada.',
    price: 210,
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85',
    isVisible: true,
    trackStock: true,
    stock: 9,
    modifiers: [],
  },
  {
    id: 'product-flan',
    categoryId: 'cat-desserts',
    name: 'Flan casero',
    description: 'Caramelo suave, porción individual.',
    price: 160,
    isVisible: true,
    trackStock: true,
    stock: 14,
    modifiers: [],
  },
  {
    id: 'product-lemonade',
    categoryId: 'cat-drinks',
    name: 'Limonada de hierbabuena',
    description: 'Limón fresco, hierbabuena y hielo.',
    price: 150,
    isVisible: true,
    trackStock: false,
    stock: 0,
    modifiers: [],
  },
  {
    id: 'product-cola',
    categoryId: 'cat-drinks',
    name: 'Refresco',
    description: 'Lata 355 ml.',
    price: 90,
    isVisible: true,
    trackStock: true,
    stock: 48,
    modifiers: [],
  },
  {
    id: 'product-coffee',
    categoryId: 'cat-drinks',
    name: 'Café espresso',
    description: 'Doble shot, tueste medio.',
    price: 120,
    isVisible: true,
    trackStock: false,
    stock: 0,
    modifiers: [],
  },
]

const ORDER_TYPES = ['LOCAL', 'DELIVERY', 'TABLE']
const PAYMENT_METHODS = ['CASH', 'CARD', 'TRANSFER']
const CUSTOMER_NAMES = [
  'María López',
  'Carlos Ruiz',
  'Ana Pérez',
  'José Díaz',
  'Laura Méndez',
  'Pedro Santos',
  'Sofía Herrera',
  null,
  null,
  'Familia García',
]

function daysAgo(n, hour = 12, minute = 0) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, minute, 0, 0)
  return d
}

function pick(arr, index) {
  return arr[index % arr.length]
}

function lineTotal(product, quantity, modifiers = []) {
  const unit =
    (product.discountPrice ?? product.price) +
    modifiers.reduce((s, m) => s + (m.priceAdjustment || 0), 0)
  return unit * quantity
}

/**
 * Genera historial de ~4 meses (~120 días) con pedidos pagados,
 * cajas cerradas y algunas órdenes activas del día.
 */
function buildHistorySeed() {
  const products = structuredClone(baseProducts)
  const orders = []
  const closedSessions = []
  let orderSeq = 1
  let movementSeq = 1

  // ~4 meses = ~120 días; generar actividad en ~70 días laborables
  for (let dayOffset = 120; dayOffset >= 1; dayOffset -= 1) {
    const weekday = daysAgo(dayOffset).getDay()
    // Menos actividad domingos, más viernes/sábado
    const isWeekend = weekday === 0 || weekday === 6
    const ordersToday =
      weekday === 0 ? 2 + (dayOffset % 2) : isWeekend ? 5 + (dayOffset % 4) : 3 + (dayOffset % 5)

    const sessionOpened = daysAgo(dayOffset, 9, 30)
    const sessionClosed = daysAgo(dayOffset, 22, 15)
    const sessionId = `cash-hist-${dayOffset}`
    let cashCollected = 0
    const transactions = []

    for (let i = 0; i < ordersToday; i += 1) {
      const productA = pick(products, dayOffset + i)
      const productB = pick(products, dayOffset + i + 3)
      const qtyA = 1 + ((dayOffset + i) % 3)
      const useSecond = (dayOffset + i) % 3 !== 0
      const items = [
        {
          id: `item-${orderSeq}-a`,
          product: structuredClone(productA),
          quantity: qtyA,
          modifiers:
            productA.id === 'product-burger'
              ? [{ id: 'meat-medium', name: 'Medio', priceAdjustment: 0 }]
              : [],
        },
      ]
      if (useSecond && productB.id !== productA.id) {
        items.push({
          id: `item-${orderSeq}-b`,
          product: structuredClone(productB),
          quantity: 1,
          modifiers: [],
        })
      }
      const total = items.reduce(
        (sum, item) => sum + lineTotal(item.product, item.quantity, item.modifiers),
        0,
      )
      const hour = 11 + (i % 10)
      const minute = (i * 7) % 60
      const createdAt = daysAgo(dayOffset, hour, minute).toISOString()
      const paidAt = daysAgo(dayOffset, hour, minute + 8).toISOString()
      const paymentMethod = pick(PAYMENT_METHODS, dayOffset + i)
      const orderId = `order-hist-${orderSeq}`

      orders.push({
        id: orderId,
        type: pick(ORDER_TYPES, dayOffset + i),
        customerName: pick(CUSTOMER_NAMES, dayOffset + i),
        items,
        total,
        status: 'PAID',
        paymentMethod,
        createdAt,
        paidAt,
      })

      if (paymentMethod === 'CASH') {
        cashCollected += total
        transactions.push({
          id: `mov-hist-${movementSeq}`,
          orderId,
          amount: total,
          paymentMethod: 'CASH',
          createdAt: paidAt,
        })
        movementSeq += 1
      }
      orderSeq += 1
    }

    const initialAmount = 500 + (dayOffset % 5) * 100
    closedSessions.push({
      id: sessionId,
      name: `Turno ${sessionOpened.toLocaleDateString('es-CU')}`,
      openedAt: sessionOpened.toISOString(),
      closedAt: sessionClosed.toISOString(),
      initialAmount,
      cashCollected,
      closingAmount: initialAmount + cashCollected,
      transactions,
    })
  }

  // Pedidos activos de hoy (pendientes) para el POS
  const todayPending = [
    {
      id: 'order-today-1',
      type: 'TABLE',
      customerName: 'Mesa 4',
      items: [
        {
          id: 'item-today-1a',
          product: structuredClone(products.find((p) => p.id === 'product-burger')),
          quantity: 2,
          modifiers: [
            { id: 'meat-medium', name: 'Medio', priceAdjustment: 0 },
            { id: 'extra-bacon', name: 'Tocineta', priceAdjustment: 80 },
          ],
        },
        {
          id: 'item-today-1b',
          product: structuredClone(products.find((p) => p.id === 'product-fries')),
          quantity: 1,
          modifiers: [],
        },
      ],
      total: 0,
      status: 'PENDING',
      createdAt: daysAgo(0, 12, 20).toISOString(),
    },
    {
      id: 'order-today-2',
      type: 'DELIVERY',
      customerName: 'Ana Pérez',
      items: [
        {
          id: 'item-today-2a',
          product: structuredClone(products.find((p) => p.id === 'product-pizza')),
          quantity: 1,
          modifiers: [],
        },
        {
          id: 'item-today-2b',
          product: structuredClone(products.find((p) => p.id === 'product-cola')),
          quantity: 2,
          modifiers: [],
        },
      ],
      total: 0,
      status: 'IN_PROGRESS',
      createdAt: daysAgo(0, 13, 5).toISOString(),
    },
  ]
  todayPending.forEach((order) => {
    order.total = order.items.reduce(
      (sum, item) => sum + lineTotal(item.product, item.quantity, item.modifiers),
      0,
    )
    orders.unshift(order)
  })

  // Caja abierta de hoy con algo de movimiento
  const openCash = {
    id: 'cash-open-today',
    name: 'Turno mañana',
    initialAmount: 800,
    cashCollected: 0,
    currentTotal: 800,
    openedAt: daysAgo(0, 9, 0).toISOString(),
    transactions: [],
  }

  // Ordenar historial: más reciente primero
  orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  closedSessions.sort((a, b) => new Date(b.closedAt) - new Date(a.closedAt))

  return {
    categories: structuredClone(baseCategories),
    products,
    cash: openCash,
    orders,
    closedSessions,
  }
}

const seed = buildHistorySeed()

const wait = () => new Promise((resolve) => window.setTimeout(resolve, 320))
const id = (prefix) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

function readDatabase() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return structuredClone(seed)
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed.categories) || !Array.isArray(parsed.products)) {
      return structuredClone(seed)
    }
    // Si no hay historial (instalación vieja parcial), rehidratar seed completo
    if (!Array.isArray(parsed.orders) || parsed.orders.length < 10) {
      return structuredClone(seed)
    }
    return { ...structuredClone(seed), ...parsed }
  } catch {
    return structuredClone(seed)
  }
}

function writeDatabase(database) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(database))
}

function updateDatabase(update) {
  const database = readDatabase()
  const result = update(database)
  writeDatabase(database)
  return result
}

const clone = (value) => structuredClone(value)

export async function fetchMenu() {
  await wait()
  const { categories, products } = readDatabase()
  return { categories: clone(categories), products: clone(products) }
}

export async function saveCategory(category) {
  await wait()
  return updateDatabase((database) => {
    const saved = {
      ...category,
      id: category.id || id('category'),
      sortOrder: category.sortOrder ?? database.categories.length,
    }
    const index = database.categories.findIndex((item) => item.id === saved.id)
    if (index < 0) database.categories.push(saved)
    else database.categories[index] = saved
    return clone(saved)
  })
}

export async function setCategoryVisibility(categoryId, isVisible) {
  await wait()
  return updateDatabase((database) => {
    const category = database.categories.find((item) => item.id === categoryId)
    if (!category) throw new Error('No se encontró la categoría.')
    category.isVisible = isVisible
    return clone(category)
  })
}

export async function deleteCategory(categoryId) {
  await wait()
  return updateDatabase((database) => {
    if (
      database.products.some((product) => product.categoryId === categoryId)
    ) {
      throw new Error('Mueve los productos antes de eliminar la categoría.')
    }
    database.categories = database.categories.filter(
      (category) => category.id !== categoryId,
    )
    return categoryId
  })
}

export async function saveProduct(product) {
  await wait()
  return updateDatabase((database) => {
    const saved = { ...product, id: product.id || id('product') }
    const index = database.products.findIndex((item) => item.id === saved.id)
    if (index < 0) database.products.push(saved)
    else database.products[index] = saved
    return clone(saved)
  })
}

export async function setProductVisibility(productId, isVisible) {
  await wait()
  return updateDatabase((database) => {
    const product = database.products.find((item) => item.id === productId)
    if (!product) throw new Error('No se encontró el producto.')
    product.isVisible = isVisible
    return clone(product)
  })
}

export async function duplicateProduct(productId) {
  await wait()
  return updateDatabase((database) => {
    const product = database.products.find((item) => item.id === productId)
    if (!product) throw new Error('No se encontró el producto.')
    const duplicate = {
      ...clone(product),
      id: id('product'),
      name: `${product.name} (copia)`,
      isVisible: false,
    }
    database.products.push(duplicate)
    return clone(duplicate)
  })
}

export async function deleteProduct(productId) {
  await wait()
  return updateDatabase((database) => {
    database.products = database.products.filter(
      (product) => product.id !== productId,
    )
    return productId
  })
}

export async function fetchOrders() {
  await wait()
  return clone(readDatabase().orders.filter((order) => order.status !== 'PAID'))
}

export async function fetchOrderHistory() {
  await wait()
  return clone(readDatabase().orders.filter((order) => order.status === 'PAID'))
}

export async function createOrder(draft) {
  await wait()
  return updateDatabase((database) => {
    if (!database.cash) {
      throw new Error(
        'Abre la caja y declara el monto inicial antes de vender.',
      )
    }
    const items = draft.items.map((item) => {
      const product = database.products.find(
        (candidate) => candidate.id === item.product.id,
      )
      if (!product || !product.isVisible)
        throw new Error('Producto no disponible.')
      if (product.trackStock && product.stock < item.quantity) {
        throw new Error(`Stock insuficiente para ${product.name}.`)
      }
      const modifiers = (item.modifiers ?? []).map((modifier) => {
        const source = product.modifiers
          .flatMap((group) => group.options)
          .find((option) => option.id === modifier.id)
        if (!source)
          throw new Error('Uno de los modificadores ya no está disponible.')
        return clone(source)
      })
      if (product.trackStock) product.stock -= item.quantity
      return {
        ...clone(item),
        product: clone(product),
        modifiers,
      }
    })
    const total = items.reduce(
      (sum, item) =>
        sum +
        ((item.product.discountPrice ?? item.product.price) +
          item.modifiers.reduce(
            (modifierSum, option) => modifierSum + option.priceAdjustment,
            0,
          )) *
          item.quantity,
      0,
    )
    const order = {
      ...draft,
      id: id('order'),
      items,
      total,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }
    database.orders.unshift(order)
    return clone(order)
  })
}

export async function finalizeOrder({ orderId, paymentMethod }) {
  await wait()
  return updateDatabase((database) => {
    if (!database.cash) throw new Error('La caja está cerrada.')
    const order = database.orders.find((candidate) => candidate.id === orderId)
    if (!order || order.status === 'PAID')
      throw new Error('Pedido no disponible.')
    order.status = 'PAID'
    order.paymentMethod = paymentMethod
    order.paidAt = new Date().toISOString()
    if (paymentMethod === 'CASH') {
      const movement = {
        id: id('movement'),
        orderId,
        amount: order.total,
        paymentMethod,
        createdAt: order.paidAt,
      }
      database.cash.transactions.push(movement)
      database.cash.cashCollected += order.total
      database.cash.currentTotal =
        database.cash.initialAmount + database.cash.cashCollected
    }
    return clone(order)
  })
}

export async function fetchOpenCash() {
  await wait()
  const cash = readDatabase().cash
  if (!cash) return null
  return {
    id: cash.id,
    name: cash.name,
    opening_amount: cash.initialAmount,
    cash_collected: cash.cashCollected,
    opened_at: cash.openedAt,
    cash_movements: cash.transactions.map((movement) => ({
      id: movement.id,
      order_id: movement.orderId,
      amount: movement.amount,
      payment_method: movement.paymentMethod,
      created_at: movement.createdAt,
    })),
  }
}

export async function openCash({ name, initialAmount }) {
  await wait()
  return updateDatabase((database) => {
    if (database.cash) throw new Error('Ya hay una caja abierta.')
    const cash = {
      id: id('cash'),
      name,
      initialAmount,
      cashCollected: 0,
      currentTotal: initialAmount,
      openedAt: new Date().toISOString(),
      transactions: [],
    }
    database.cash = cash
    return {
      id: cash.id,
      name: cash.name,
      opening_amount: cash.initialAmount,
      cash_collected: cash.cashCollected,
      opened_at: cash.openedAt,
      cash_movements: [],
    }
  })
}

export async function closeCash() {
  await wait()
  return updateDatabase((database) => {
    if (!database.cash) throw new Error('No hay una caja abierta.')
    if (database.orders.some((order) => order.status !== 'PAID')) {
      throw new Error('Cobra o cancela los pedidos activos antes de cerrar.')
    }
    const session = {
      id: database.cash.id,
      name: database.cash.name,
      openedAt: database.cash.openedAt,
      closedAt: new Date().toISOString(),
      initialAmount: database.cash.initialAmount,
      cashCollected: database.cash.cashCollected,
      closingAmount: database.cash.currentTotal,
      transactions: database.cash.transactions,
    }
    database.closedSessions.unshift(session)
    database.cash = null
    return session
  })
}

/** Reinicia el almacén local al seed de 4 meses (útil en pruebas). */
export async function resetDemoDatabase() {
  await wait()
  writeDatabase(structuredClone(seed))
  return true
}
