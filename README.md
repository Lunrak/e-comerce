# Mesa Gestión

Aplicación React/Vite para administrar el menú, caja, ventas y pedidos de un restaurante. Con Supabase configurado, los datos se sincronizan en la nube; sin credenciales funciona en modo demo y conserva los datos en el navegador.

## Desarrollo

```sh
npm install
npm run dev
```

Este repositorio es una aplicación web con Vite, no una app Expo. Abre la URL que imprime Vite (normalmente `http://localhost:5173`). Si Supabase no está configurado, entra por **Modo local** como administrador o caja; los cambios se guardan en el almacenamiento local de ese navegador. No se requiere cuenta para explorar la demo.

## Supabase

1. Crea un proyecto y copia `.env.example` a `.env.local`.
2. Completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con la URL y la clave pública `anon`/publishable del proyecto.
3. Ejecuta `supabase/migrations/20261104000100_initial_schema.sql` desde el SQL Editor de Supabase. La migración crea el esquema, RLS, RPCs y el menú inicial.
4. Crea cuentas desde **Authentication → Users → Add user**. No existe registro público.
5. Vincula cada usuario con el negocio desde el SQL Editor. Usa `admin` para administrador o `cashier` para cajero:

```sql
insert into public.profiles (id, business_id, full_name, role)
select id, '00000000-0000-4000-8000-000000000001', 'Nombre del equipo', 'admin'
from auth.users
where email = 'admin@restaurante.com';
```

El rol `admin` puede editar productos, categorías y precios. `cashier` puede abrir caja y operar pedidos, pero RLS bloquea cambios del menú en la base de datos.

La sesión, el menú, los pedidos, la caja y los pagos se guardan en Supabase. Los cambios del menú se sincronizan en vivo entre sesiones conectadas. El carrito sin confirmar se guarda en `localStorage` de ese navegador y se limpia al confirmar pedido o cerrar sesión. La migración recalcula precios en Postgres; no confía en los totales enviados por el cliente.

La clave `service_role` nunca debe entrar en el frontend ni en variables `VITE_*`.

Sin URL/clave de un proyecto Supabase no puede validarse la sesión ni la sincronización entre dispositivos desde este entorno. El login informa cuando faltan las variables.
