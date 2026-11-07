# Mesa Gestión - Sistema de Administración para Restaurantes

Aplicación web para la gestión integral de un restaurante, permitiendo administrar el menú, la caja y los pedidos en tiempo real. Este proyecto es una demostración completa de desarrollo Full-Stack, utilizando tecnologías modernas para el frontend y un backend como servicio (BaaS) para la persistencia y la lógica de negocio.

## 🎯 Propósito del Proyecto

El objetivo fue construir una herramienta práctica y funcional que resolviera una necesidad real en el sector de la hostelería: la gestión de pedidos y la administración del menú. El proyecto se centra en la seguridad (autenticación y roles), la integridad de los datos (validación en el backend) y la experiencia de usuario (sincronización en vivo).

## ✨ Características Principales

- **Autenticación y Roles**: Sistema de login con roles diferenciados: `admin` (puede editar el menú y precios) y `cashier` (puede operar la caja y los pedidos).
- **Gestión del Menú**: CRUD completo de productos, categorías y precios, con sincronización en vivo entre todas las sesiones conectadas.
- **Operación de Caja y Pedidos**: Apertura de caja, creación de pedidos, gestión de un carrito de compras (con persistencia local) y registro de pagos.
- **Seguridad a Nivel de Base de Datos**: Uso de Row Level Security (RLS) en Supabase para garantizar que los usuarios solo puedan acceder a los datos de su negocio y que los roles se respeten a nivel de base de datos.
- **Integridad de Datos**: Los precios y totales de los pedidos son recalculados en el backend (PostgreSQL) para evitar manipulaciones desde el cliente.

## 🛠️ Stack Tecnológico

- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **Backend y Base de Datos**: Supabase (PostgreSQL, Autenticación, RLS, RPCs)
- **Control de Calidad**: ESLint, Prettier

## 🚀 Cómo Probar

1.  Clona el repositorio: `git clone https://github.com/Lunrak/e-comerce.git`
2.  Instala las dependencias: `npm install`
3.  Configura las variables de entorno:
    - Copia `.env.example` a `.env.local`.
    - Rellena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con las credenciales de tu proyecto de Supabase.
4.  Ejecuta la migración SQL en el editor de Supabase para crear el esquema de la base de datos.
5.  Crea un usuario y asígnale un rol (`admin` o `cashier`) siguiendo las instrucciones del `README` del repositorio.
6.  Inicia la aplicación: `npm run dev`

## 💡 Aspectos Técnicos a Destacar

- **Arquitectura Full-Stack**: El proyecto no se limita al frontend; implementa una lógica de backend robusta utilizando las capacidades de Supabase (RLS, RPCs), demostrando una comprensión profunda de la seguridad y la integridad de los datos.
- **Seguridad en Profundidad**: La implementación de Row Level Security (RLS) y el recálculo de precios en el servidor son ejemplos de buenas prácticas de seguridad, cruciales en aplicaciones de comercio.
- **Sincronización en Tiempo Real**: La capacidad de sincronizar los cambios del menú entre múltiples sesiones demuestra el uso de funcionalidades avanzadas de Supabase, mejorando la colaboración y la consistencia de los datos.
