import { requireSupabase } from '../../lib/supabase.ts'
import { isSupabaseConfigured } from '../../lib/supabase.ts'

const DEMO_SESSION_KEY = 'mesa:demo-session:v1'
const ACTIVITY_KEY = 'mesa:last-activity:v1'
const DISPLAY_NAME_KEY = 'mesa:display-name:v1'
const SESSION_TIMEOUT_MS = 3 * 60 * 60 * 1000 // 3 horas

export function touchActivity() {
  try {
    localStorage.setItem(ACTIVITY_KEY, String(Date.now()))
  } catch {
    // ignore
  }
}

export function isSessionExpired() {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY)
    if (!raw) return true
    const last = Number(raw)
    if (!Number.isFinite(last)) return true
    return Date.now() - last > SESSION_TIMEOUT_MS
  } catch {
    return true
  }
}

export function getStoredDisplayName() {
  try {
    return localStorage.getItem(DISPLAY_NAME_KEY) || ''
  } catch {
    return ''
  }
}

function setStoredDisplayName(name: string) {
  try {
    if (name) localStorage.setItem(DISPLAY_NAME_KEY, name)
    else localStorage.removeItem(DISPLAY_NAME_KEY)
  } catch {
    // ignore
  }
}

function demoIdentity(
  role: 'admin' | 'cashier' = 'admin',
  displayName?: string,
) {
  const profile = {
    id: `demo-${role}`,
    business_id: 'demo-restaurant',
    full_name:
      displayName ||
      (role === 'admin' ? 'Hansel Rodriguez' : 'Equipo de caja'),
    role,
  }
  return {
    user: { id: profile.id, email: `${role}@mesa.local` },
    profile,
    displayName: profile.full_name,
  }
}

async function getProfile(userId: string) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('profiles')
    .select('id, full_name, role, business_id')
    .eq('id', userId)
    .single()

  if (error) throw new Error(`No se pudo cargar el perfil: ${error.message}`)
  if (!data || !['admin', 'cashier'].includes(data.role)) {
    throw new Error(
      'El usuario no tiene un rol habilitado para esta aplicación.',
    )
  }
  return data
}

export async function restoreSession() {
  if (isSessionExpired()) {
    if (!isSupabaseConfigured) {
      localStorage.removeItem(DEMO_SESSION_KEY)
    } else {
      try {
        const client = requireSupabase()
        await client.auth.signOut()
      } catch {
        // ignore
      }
    }
    setStoredDisplayName('')
    return null
  }

  if (!isSupabaseConfigured) {
    try {
      const session = localStorage.getItem(DEMO_SESSION_KEY)
      if (!session) return null
      const parsed = JSON.parse(session)
      touchActivity()
      return {
        ...parsed,
        displayName:
          getStoredDisplayName() || parsed.profile?.full_name || '',
      }
    } catch {
      localStorage.removeItem(DEMO_SESSION_KEY)
      return null
    }
  }

  const client = requireSupabase()
  const { data, error } = await client.auth.getSession()
  if (error) throw error
  if (!data.session) return null

  const profile = await getProfile(data.session.user.id)
  touchActivity()
  return {
    user: data.session.user,
    profile,
    displayName: getStoredDisplayName() || profile.full_name || '',
  }
}

/** Credenciales de demostración predefinidas (modo local). */
export const DEMO_ADMIN_USER = 'test'
export const DEMO_ADMIN_PASSWORD = 'test123'

export async function signIn(credentials: {
  email: string
  password: string
  role?: 'admin' | 'cashier'
  displayName?: string
}) {
  const displayName = credentials.displayName?.trim() || ''
  const loginId = (credentials.email || '').trim().toLowerCase()
  const password = credentials.password || ''

  if (!isSupabaseConfigured) {
    // Usuario predefinido: test / test123 → administrador con historial de 4 meses
    const isKnownTest =
      loginId === DEMO_ADMIN_USER ||
      loginId === 'test@mesa.local' ||
      loginId === ''

    if (
      loginId &&
      password &&
      !isKnownTest &&
      password !== DEMO_ADMIN_PASSWORD &&
      !credentials.role
    ) {
      throw new Error(
        'Credenciales incorrectas. En modo demo usa test / test123.',
      )
    }

    if (
      isKnownTest &&
      password &&
      password !== DEMO_ADMIN_PASSWORD &&
      !credentials.role
    ) {
      throw new Error('Contraseña incorrecta. Usa test123.')
    }

    const role: 'admin' | 'cashier' =
      credentials.role === 'cashier' ? 'cashier' : 'admin'

    const identity = demoIdentity(
      role,
      displayName || (role === 'admin' ? 'Test Admin' : 'Equipo de caja'),
    )
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(identity))
    setStoredDisplayName(identity.displayName)
    touchActivity()
    return identity
  }

  const client = requireSupabase()
  const { data, error } = await client.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  })
  if (error) throw error
  if (!data.user) throw new Error('Supabase no devolvió un usuario válido.')

  try {
    const profile = await getProfile(data.user.id)
    const name = displayName || profile.full_name || ''
    setStoredDisplayName(name)
    touchActivity()
    return {
      user: data.user,
      profile,
      displayName: name,
    }
  } catch (profileError) {
    await client.auth.signOut()
    throw profileError
  }
}

export async function signOut() {
  setStoredDisplayName('')
  try {
    localStorage.removeItem(ACTIVITY_KEY)
  } catch {
    // ignore
  }
  if (!isSupabaseConfigured) {
    localStorage.removeItem(DEMO_SESSION_KEY)
    return
  }
  const client = requireSupabase()
  const { error } = await client.auth.signOut()
  if (error) throw error
}
