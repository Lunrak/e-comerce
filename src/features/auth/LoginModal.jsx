import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowRight, Eye, EyeOff, LockKeyhole, User, X } from 'lucide-react'
import { isSupabaseConfigured } from '../../lib/supabase.ts'
import { signIn } from './authSlice.js'
import './LoginModal.css'

function LoginModal({ onClose, onSuccess }) {
  const dispatch = useDispatch()
  const { status, error } = useSelector((state) => state.auth)
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!displayName.trim()) {
      setFormError('Indica tu nombre para el saludo.')
      return
    }
    try {
      await dispatch(
        signIn({
          email: email.trim(),
          password,
          displayName: displayName.trim(),
        }),
      ).unwrap()
      onSuccess?.()
      onClose()
    } catch (signInError) {
      setFormError(signInError || 'No se pudo iniciar sesión.')
    }
  }

  const enterDemo = async (role) => {
    setFormError('')
    try {
      await dispatch(
        signIn({
          email: '',
          password: '',
          role,
          displayName:
            displayName.trim() || (role === 'admin' ? 'Administrador' : 'Caja'),
        }),
      ).unwrap()
      onSuccess?.()
      onClose()
    } catch (signInError) {
      setFormError(signInError || 'No se pudo abrir la demostración.')
    }
  }

  const errorMessage = formError || error

  return (
    <div className="login-modal-overlay" onMouseDown={onClose}>
      <section
        aria-label="Acceso de administrador"
        aria-modal="true"
        className="login-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Cerrar"
          className="login-modal-close"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="login-modal-header">
          <span className="login-modal-eyebrow">ACCESO DE EQUIPO</span>
          <h2>Iniciar sesión</h2>
          <p>
            {isSupabaseConfigured
              ? 'Introduce tu nombre, correo y contraseña.'
              : 'Modo local: elige un rol de demostración.'}
          </p>
        </div>

        {isSupabaseConfigured ? (
          <form className="login-modal-form" onSubmit={handleSubmit}>
            <label htmlFor="modal-display-name">
              Nombre
              <span className="login-modal-input-wrap">
                <User size={15} />
                <input
                  autoComplete="name"
                  disabled={status === 'authenticating'}
                  id="modal-display-name"
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="Cómo te saludamos"
                  required
                  type="text"
                  value={displayName}
                />
              </span>
            </label>
            <label htmlFor="modal-email">
              Correo electrónico
              <input
                autoComplete="username"
                disabled={status === 'authenticating'}
                id="modal-email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nombre@restaurante.com"
                required
                type="email"
                value={email}
              />
            </label>
            <label htmlFor="modal-password">
              Contraseña
              <span className="login-modal-password-wrap">
                <LockKeyhole size={15} />
                <input
                  autoComplete="current-password"
                  disabled={status === 'authenticating'}
                  id="modal-password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Tu contraseña"
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={
                    showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                  }
                  className="login-modal-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  type="button"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>
            <button
              className="login-modal-submit"
              disabled={status === 'authenticating'}
              type="submit"
            >
              {status === 'authenticating' ? 'Verificando…' : 'Entrar'}
              {status === 'authenticating' ? (
                <span className="button-spinner" />
              ) : (
                <ArrowRight size={17} />
              )}
            </button>
          </form>
        ) : (
          <div className="login-modal-demo">
            <p className="login-modal-demo-hint">
              Usuario predefinido con historial de ~4 meses:
              <br />
              <strong>test</strong> / <strong>test123</strong>
            </p>
            <label htmlFor="demo-display-name">
              Nombre (opcional)
              <input
                id="demo-display-name"
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Cómo te saludamos"
                type="text"
                value={displayName}
              />
            </label>
            <label htmlFor="demo-user">
              Usuario
              <input
                id="demo-user"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="test"
                type="text"
                value={email}
              />
            </label>
            <label htmlFor="demo-password">
              Contraseña
              <input
                id="demo-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="test123"
                type="password"
                value={password}
              />
            </label>
            <button
              className="login-modal-submit"
              disabled={status === 'authenticating'}
              onClick={async () => {
                setFormError('')
                try {
                  await dispatch(
                    signIn({
                      email: email.trim() || 'test',
                      password: password || 'test123',
                      displayName: displayName.trim() || 'Test Admin',
                      role: 'admin',
                    }),
                  ).unwrap()
                  onSuccess?.()
                  onClose()
                } catch (err) {
                  setFormError(err || 'No se pudo iniciar sesión.')
                }
              }}
              type="button"
            >
              {status === 'authenticating'
                ? 'Preparando…'
                : 'Entrar como administrador (test)'}
              {status === 'authenticating' ? (
                <span className="button-spinner" />
              ) : (
                <ArrowRight size={17} />
              )}
            </button>
            <button
              className="login-modal-secondary"
              disabled={status === 'authenticating'}
              onClick={() => enterDemo('cashier')}
              type="button"
            >
              Probar acceso de caja
            </button>
          </div>
        )}

        {errorMessage && (
          <p className="login-modal-error" role="alert">
            {errorMessage}
          </p>
        )}
      </section>
    </div>
  )
}

export default LoginModal
