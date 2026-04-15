import { prisma } from '@/lib/db';
import Link from 'next/link';
import SucursalesGrid from '@/components/SucursalesGrid';

export default async function SucursalesList() {
  const sucursales = await prisma.sucursal.findMany({
    include: {
      ciudad: {
        include: {
          estado: true
        }
      }
    },
    orderBy: { nombre: 'asc' }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-bold text-white">Sucursales Activas</h1>
          <p className="text-slate-400 mt-1">Gestión de ubicaciones de Refaccionaria Monterrey</p>
        </div>
        <Link 
          href="/sucursales/nueva"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-indigo-500/20 transition-all font-medium flex items-center gap-2 whitespace-nowrap"
        >
          <span>➕</span> Nueva Sucursal
        </Link>
      </div>

      {/* 
          FACT: Solo se pueden pasar objetos planos a Client Components. 
          Los campos Decimal de la BD (como departamentoId) no son compatibles y causan un crash.
          MAP: Limpiamos los datos para enviar solo tipos primitivos (string/number).
      */}
      <SucursalesGrid initialSucursales={sucursales.map(s => ({
        id: s.id,
        nombre: s.nombre,
        direccion: s.direccion,
        ciudad: {
          nombre: s.ciudad.nombre,
          estado: {
            nombre: s.ciudad.estado.nombre
          }
        }
      }))} />
    </div>
  );
}
