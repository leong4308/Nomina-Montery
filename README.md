# Nómina Monterrey

Un sistema integral y profesional para la administración de personal, nóminas y estructura organizacional, diseñado para ofrecer una gestión eficiente y centralizada de recursos humanos tanto en web como en dispositivos móviles.

![Hero Image](https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200)

## Características Principales

- **Gestión de Empleados**: Control detallado de expedientes, incluyendo datos personales, teléfonos, fechas de contratación y jerarquías (Gerentes/Subordinados).
- **Estructura Organizacional**: Capacidad para administrar múltiples Sucursales, Departamentos, Ciudades y Estados, permitiendo una visión clara de la distribución geográfica de la empresa.
- **Control de Puestos**: Definición de roles con rangos salariales (mínimo/máximo) y vinculación directa con el tabulador organizacional.
- **Reportes Profesionales**: Generación de documentos y estados de nómina en formato PDF con diseños limpios y profesionales (usando jsPDF).
- **Multiplataforma**: Acceso total desde el navegador o mediante la aplicación nativa para Android, compilada con Capacitor.
- **Seguridad y Robustez**: Base de datos relacional PostgreSQL gestionada con Prisma ORM para garantizar la integridad de los datos y un desarrollo Type-Safe.
- **Interfaz Premium**: Diseño moderno y responsivo construido con Next.js y Tailwind CSS 4, optimizado para la mejor experiencia de usuario.

## Stack Tecnológico

- **Frontend**: [Next.js](https://nextjs.org/) (React 19)
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Base de Datos**: [PostgreSQL](https://www.postgresql.org/)
- **Móvil**: [Capacitor](https://capacitorjs.com/)
- **Iconografía**: [Lucide React](https://lucide.dev/)
- **Utilidades**: jsPDF, AutoTable, TypeScript

## Estructura de Datos

El sistema maneja un modelo relacional complejo que incluye:

- **Geografía**: Estados y Ciudades.
- **Organización**: Sucursales y Departamentos.
- **Recursos Humanos**: Empleados y Puestos con dependencias jerárquicas.

---

© 2026 Nómina Monterrey - Sistema de Control Administrativo.
