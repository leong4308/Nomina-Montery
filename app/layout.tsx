import type { Metadata } from 'next';
import './globals.css';
import NavItem from '../components/NavItem';

export const metadata: Metadata = {
  title: 'Nómina - Refaccionaria Monterrey',
  description: 'Sistema integral de nóminas MVT adaptado a React',
  other: {
    // Prevents Dark Reader browser extension from injecting attributes into SVG
    // elements (e.g. data-darkreader-inline-stroke), which causes React hydration mismatches.
    'darkreader-lock': '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning data-darkreader-ignore>
      <body suppressHydrationWarning className="bg-[#0f172a] text-slate-200 min-h-screen font-sans selection:bg-cyan-500/30">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 bg-slate-950 border-r border-slate-800/60 flex flex-col transition-all shadow-2xl relative z-20">
            <div className="p-8">
              <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 tracking-tighter">
                NóminaRM
              </h2>
            </div>
            <nav className="flex-1 px-4 space-y-1.5 mt-2">
              <NavItem href="/" icon="🏠" label="Inicio" />
              <NavItem href="/empleados" icon="👥" label="Empleados" />
              <NavItem href="/sucursales" icon="🏢" label="Sucursales" />
              <NavItem href="/departamentos" icon="📂" label="Departamentos" />
              <NavItem href="/reporte-nomina" icon="📄" label="Generar Nómina" />
              <NavItem href="/reportes" icon="📊" label="Reportes Especiales" />
            </nav>
            <div className="p-6 border-t border-slate-800/50 mt-auto">
              <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Usuario Activo</p>
                <p className="text-xs text-white font-bold">Administrador</p>
              </div>
            </div>
          </aside>
          
          {/* Main Content */}
          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0f172a] p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
