import Link from 'next/link';
import { prisma } from '../lib/db';
import { Users, Building, Banknote, ShieldCheck } from 'lucide-react';
import ClientIcon from '../components/ClientIcon';

export default async function Home() {
  const employeeCount = await prisma.empleado.count();

  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-800/40 p-10 rounded-3xl border border-slate-700/50 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-black text-white tracking-tight">Refaccionaria Monterrey</h1>
          <p className="text-slate-400 mt-3 text-xl max-w-2xl leading-relaxed">
            Sistema Integral de Nómina y Recursos Humanos. Gestionando actualmente <span className="text-white font-bold">{employeeCount}</span> colaboradores activos.
          </p>
        </div>scm-history-item:/home/gabriel/Documentos/oracle?%7B%22repositoryId%22%3A%22scm0%22%2C%22historyItemId%22%3A%22a5d5c005902816507a5e413fb4358094440dc72a%22%2C%22historyItemParentId%22%3A%22a1881b1f2d6960a1c476ab0e7d9b1c2b759d764b%22%2C%22historyItemDisplayId%22%3A%22a5d5c00%22%7D
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <DashboardCard
          title="Empleados"
          description="Gestión integral de personal, expedientes digitales y alta de nuevos colaboradores."
          href="/empleados"
          icon={<Users size={40} />}
          color="blue"
        />
        <DashboardCard
          title="Sucursales"
          description="Control de sedes operativas, departamentos y estructura organizacional."
          href="/sucursales"
          icon={<Building size={40} />}
          color="emerald"
        />
        <DashboardCard
          title="Puestos"
          description="Catálogo de cargos, tabuladores salariales y gestión de roles."
          href="/puestos"
          icon={<ShieldCheck size={40} />}
          color="amber"
        />
        <DashboardCard
          title="Reporte Nómina"
          description="Cálculo dinámico de percepciones, ISR, IMSS y generación de reportes PDF."
          href="/reporte-nomina"
          icon={<Banknote size={40} />}
          color="purple"
        />
      </div>
    </div>
  );
}

function DashboardCard({ title, description, href, icon, color }: { title: string, description: string, href: string, icon: React.ReactNode, color: string }) {
  const colors: Record<string, string> = {
    blue: "from-blue-600 to-indigo-600 shadow-blue-500/20 group-hover:shadow-blue-500/40 border-blue-500/20",
    emerald: "from-emerald-600 to-teal-600 shadow-emerald-500/20 group-hover:shadow-emerald-500/40 border-emerald-500/20",
    amber: "from-amber-500 to-orange-600 shadow-amber-500/20 group-hover:shadow-amber-500/40 border-amber-500/20",
    purple: "from-purple-600 to-pink-600 shadow-purple-500/20 group-hover:shadow-purple-500/40 border-purple-500/20",
  };

  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-2xl bg-slate-800/50 p-8 border ${colors[color]} shadow-xl transition-all duration-500 hover:-translate-y-3`}>
      <div className="mb-6 text-white bg-slate-700/50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-500">
        <ClientIcon>{icon}</ClientIcon>
      </div>
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
      </div>
      <div className="mt-8 flex items-center text-white/50 font-bold text-sm uppercase tracking-widest group-hover:text-white transition-colors">
        Acceder al módulo <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
      </div>
    </Link>
  );
}
