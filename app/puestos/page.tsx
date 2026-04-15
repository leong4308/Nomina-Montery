import { prisma } from '@/lib/db';
import { Briefcase, Banknote, Users } from 'lucide-react';
import DeletePuestoBtn from '@/components/DeletePuestoBtn';
import NuevoPuestoForm from '@/components/NuevoPuestoForm';

export default async function PuestosPage() {
  const puestos = await prisma.puesto.findMany({
    include: {
      _count: {
        select: { empleados: true }
      }
    },
    orderBy: { nombre: 'asc' }
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-bold text-white">Catálogo de Puestos</h1>
          <p className="text-slate-400 mt-1">Gestión de cargos y tabuladores salariales base</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Formulario de creación */}
        <div className="xl:col-span-1">
          <NuevoPuestoForm />
        </div>

        {/* Listado de puestos */}
        <div className="xl:col-span-2">
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-800/80 text-slate-400 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-medium">ID</th>
                  <th className="px-6 py-4 font-medium">Nombre del Puesto</th>
                  <th className="px-6 py-4 font-medium">Rango Salarial</th>
                  <th className="px-6 py-4 font-medium text-center">Empleados</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {puestos.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-700/30 transition-colors group">
                    <td className="px-6 py-4 text-xs font-mono text-slate-500">{p.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-700 rounded-lg text-slate-400 group-hover:text-blue-400 transition-colors">
                          <Briefcase size={18} />
                        </div>
                        <span className="font-medium text-white">{p.nombre}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col text-sm">
                        <div className="text-emerald-400 font-bold">
                          Min: ${p.salario_min?.toLocaleString()}
                        </div>
                        <div className="text-emerald-500/60">
                          Max: ${p.salario_max?.toLocaleString()}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-900 text-slate-400 border border-slate-700">
                        <Users size={12} /> {p._count.empleados}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DeletePuestoBtn id={p.id} hasEmployees={p._count.empleados > 0} />
                    </td>
                  </tr>
                ))}
                {puestos.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-slate-500 italic">
                      No hay puestos registrados aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
