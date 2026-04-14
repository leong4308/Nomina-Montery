import { prisma } from "@/lib/db";
import Link from "next/link";
import { Building2, MapPin, Users } from "lucide-react";
import DeleteEstructuraBtn from "@/components/DeleteEstructuraBtn";
import ClientIcon from "@/components/ClientIcon";

export default async function DepartamentosPage() {
  const departamentos = await prisma.departamento.findMany({
    include: {
      sucursal: true,
      _count: {
        select: { empleados: true }
      }
    },
    orderBy: { nombre: 'asc' }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white">Departamentos</h1>
        <p className="text-slate-400 mt-1">Gestión de áreas de la Refaccionaria Monterrey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departamentos.map(depto => (
          <div key={depto.id} className="group relative">
            <Link 
              href={`/departamentos/${depto.id}`}
              className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all overflow-hidden relative block"
            >
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <ClientIcon><Building2 size={24} /></ClientIcon>
                </div>
                <span className="text-xs font-mono text-slate-500 mr-8">ID: #{depto.id}</span>
              </div>

              <h2 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{depto.nombre}</h2>
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                <ClientIcon><MapPin size={14} /></ClientIcon>
                <span>Sucursal: {depto.sucursal.nombre}</span>
              </div>

              <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ClientIcon><Users size={16} /></ClientIcon>
                  <span className="text-sm font-medium">{depto._count.empleados} Empleados</span>
                </div>
                <span className="text-blue-400 text-xs font-semibold group-hover:underline">
                  Ver detalles
                </span>
              </div>
            </Link>
            
            <div className="absolute top-4 right-4 z-20">
              <DeleteEstructuraBtn id={depto.id} tipo="departamento" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
