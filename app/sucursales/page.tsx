import { prisma } from '@/lib/db';
import Link from 'next/link';
import DeleteEstructuraBtn from '@/components/DeleteEstructuraBtn';

export default async function SucursalesList() {
  const sucursales = await prisma.sucursal.findMany({
    include: {
      ciudad: {
        include: {
          estado: true
        }
      }
    }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-white">Sucursales Activas</h1>
        <Link 
          href="/sucursales/nueva"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-indigo-500/20 transition-all font-medium flex items-center gap-2"
        >
          <span>➕</span> Nueva Sucursal
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sucursales.map(suc => {
          return (
            <div key={suc.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl hover:border-indigo-500/50 transition-all group relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:scale-110 transition-transform">
                  🏢
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-700">ID: {suc.id}</span>
                  <DeleteEstructuraBtn id={suc.id} tipo="sucursal" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{suc.nombre}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">{suc.direccion}</p>
              <div className="pt-4 border-t border-slate-700/50 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-900/50 rounded-md text-[10px] text-slate-400 border border-slate-700 uppercase tracking-tight">{suc.ciudad.nombre}</span>
                <span className="px-2 py-1 bg-slate-900/50 rounded-md text-[10px] text-slate-400 border border-slate-700 uppercase tracking-tight">{suc.ciudad.estado.nombre}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
