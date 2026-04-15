import Link from 'next/link';
import { prisma } from '../lib/db';
import { Users, Building, Banknote, ShieldCheck } from 'lucide-react';
import ClientIcon from '../components/ClientIcon';

export default async function Home() {
  const employeeCount = await prisma.empleado.count();

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in-up py-4">
      <header className="bg-slate-800/20 p-8 rounded-[2rem] border border-slate-700/50 shadow-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black text-white tracking-tight">Refaccionaria Monterrey</h1>
          <p className="text-slate-400 mt-2 text-lg max-w-xl leading-relaxed">
            Sistema Integral de Nómina y Recursos Humanos. 
            Gestionando actualmente <span className="text-blue-400 font-bold">{employeeCount}</span> colaboradores activos.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          title="Empleados"
          description="Gestión de expedientes digitales y alta de personal."
          href="/empleados"
          icon={<Users size={28} />}
          color="blue"
        />
        <DashboardCard
          title="Sucursales"
          description="Control de sedes y estructura organizacional."
          href="/sucursales"
          icon={<Building size={28} />}
          color="emerald"
        />
        <DashboardCard
          title="Puestos"
          description="Catálogo de cargos y tabuladores salariales."
          href="/puestos"
          icon={<ShieldCheck size={28} />}
          color="amber"
        />
        <DashboardCard
          title="Departamentos"
          description="Administración de áreas operativas y equipos."
          href="/departamentos"
          icon={<Users size={28} />}
          color="indigo"
        />
        <DashboardCard
          title="Generar Nómina"
          description="Cálculo de percepciones y reportes PDF."
          href="/reporte-nomina"
          icon={<Banknote size={28} />}
          color="purple"
        />
        <DashboardCard
          title="Reportes Especiales"
          description="Consultas y analíticas avanzadas de datos."
          href="/reportes"
          icon={<Banknote size={28} />}
          color="rose"
        />
      </div>
    </div>
  );
}

function DashboardCard({ title, description, href, icon, color }: { title: string, description: string, href: string, icon: React.ReactNode, color: string }) {
  const colors: Record<string, string> = {
    blue: "hover:border-blue-500/50 shadow-blue-500/5",
    emerald: "hover:border-emerald-500/50 shadow-emerald-500/5",
    amber: "hover:border-amber-500/50 shadow-amber-500/5",
    indigo: "hover:border-indigo-500/50 shadow-indigo-500/5",
    purple: "hover:border-purple-500/50 shadow-purple-500/5",
    rose: "hover:border-rose-500/50 shadow-rose-500/5",
  };

  return (
    <Link href={href} className={`group block rounded-3xl bg-slate-900/40 p-6 border border-slate-800/80 shadow-lg transition-all duration-300 hover:bg-slate-800/40 hover:-translate-y-1 ${colors[color]}`}>
      <div className="mb-4 text-white bg-slate-800 w-12 h-12 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-slate-700/50">
        <ClientIcon>{icon}</ClientIcon>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4">{description}</p>
      <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.2em] group-hover:text-white transition-colors flex items-center">
        Acceder <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
      </div>
    </Link>
  );
}
