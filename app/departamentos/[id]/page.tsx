import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building2, Users, MapPin, Briefcase } from "lucide-react";

export default async function DepartamentoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const depto = await prisma.departamento.findUnique({
    where: { id: parseInt(id) },
    include: {
      sucursales: {
        include: { ciudad: { include: { estado: true } } }
      },
      empleados: {
        include: { 
          puesto: true,
          // Añadimos la sucursal del empleado como respaldo
          sucursal: {
            include: { ciudad: { include: { estado: true } } }
          }
        }
      }
    }
  });

  if (!depto) notFound();

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
        <Link href="/departamentos" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">{depto.nombre}</h1>
          <p className="text-slate-400">Detalles del Departamento y Personal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info General */}
        <div className="space-y-6">
          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Building2 size={18} className="text-blue-400" /> Ubicación
            </h2>
            {/* 
                PROBLEMA: Algunos departamentos no tienen sucursal vinculada en la BD.
                SOLUCION: Mostrar la sucursal del depto, y si no tiene, heredar la del primer empleado.
            */}
            {(() => {
              const sucursalPrincipal = depto.sucursales[0] || depto.empleados[0]?.sucursal;
              
              return (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Sucursal</p>
                    <p className="text-white">{sucursalPrincipal?.nombre || 'No asignada'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Dirección</p>
                    <p className="text-white text-sm">{sucursalPrincipal?.direccion || 'Sin dirección'}</p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <MapPin size={14} />
                    <span>
                      {sucursalPrincipal?.ciudad?.nombre || 'N/A'}, {sucursalPrincipal?.ciudad?.estado?.nombre || 'N/A'}
                    </span>
                  </div>
                </div>
              );
            })()}
          </section>

          <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-2xl text-center">
            <Users size={32} className="text-blue-400 mx-auto mb-2" />
            <p className="text-3xl font-black text-white">{depto.empleados.length}</p>
            <p className="text-xs text-blue-300 uppercase font-bold">Empleados Totales</p>
          </div>
        </div>

        {/* Lista de Empleados en este Depto */}
        <div className="md:col-span-2">
          <section className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Users size={18} className="text-emerald-400" /> Personal Asignado
              </h2>
            </div>
            <div className="divide-y divide-slate-700/50">
              {depto.empleados.length > 0 ? depto.empleados.map(emp => (
                <div key={emp.id} className="p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold uppercase">
                      {emp.nombre[0]}{(emp.apaterno + ' ' + (emp.amaterno || ''))[0]}
                    </div>
                    <div>
                      <p className="text-white font-medium">{emp.nombre} {(emp.apaterno + ' ' + (emp.amaterno || ''))}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Briefcase size={12} /> {emp.puesto.nombre}
                      </p>
                    </div>
                  </div>
                  <Link 
                    href={`/empleados/${emp.id}`}
                    className="text-blue-400 text-xs font-bold hover:underline"
                  >
                    Ver Perfil
                  </Link>
                </div>
              )) : (
                <div className="p-12 text-center text-slate-500">
                  No hay empleados registrados en este departamento.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
