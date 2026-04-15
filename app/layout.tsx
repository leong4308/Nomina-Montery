import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Nómina - Refaccionaria Monterrey',
  description: 'Sistema integral de nóminas MVT adaptado a React',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-[#0f172a] text-slate-200 min-h-screen font-sans selection:bg-cyan-500/30">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-all">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                NóminaRM
              </h2>
            </div>
            <nav className="flex-1 px-4 space-y-2 mt-4">
              <NavItem href="/" icon="🏠" label="Inicio" />
              <NavItem href="/empleados" icon="👥" label="Empleados" />
              <NavItem href="/sucursales" icon="🏢" label="Sucursales" />
              <NavItem href="/departamentos" icon="📂" label="Departamentos" />
              <NavItem href="/reporte-nomina" icon="📄" label="Generar Nómina" />
              <NavItem href="/reportes" icon="📊" label="Reportes Especiales" />
            </nav>
          </aside>
          
          {/* Main Content */}
          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link href={href} className="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all hover:bg-slate-800 hover:text-white text-slate-400 group">
      <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="font-medium">{label}</span>
    </Link>
  );
}
