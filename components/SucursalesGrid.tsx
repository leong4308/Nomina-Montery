"use client";

import { useState } from "react";
import Link from 'next/link';
import { Search, Building2, MapPin, Hash, Edit } from "lucide-react";
import DeleteEstructuraBtn from "@/components/DeleteEstructuraBtn";

interface Sucursal {
  id: number;
  nombre: string;
  direccion: string;
  ciudad: {
    nombre: string;
    estado: {
      nombre: string;
    }
  }
}

interface Props {
  initialSucursales: Sucursal[];
}

export default function SucursalesGrid({ initialSucursales }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSucursales = initialSucursales.filter(suc => 
    suc.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    suc.direccion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    suc.ciudad.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre, dirección o ciudad..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSucursales.length > 0 ? (
          filteredSucursales.map(suc => (
            <div key={suc.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl hover:border-indigo-500/50 transition-all group relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:scale-110 transition-transform">
                  <Building2 size={24} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-700 flex items-center gap-1">
                    <Hash size={10} /> {suc.id}
                  </span>
                  <Link 
                    href={`/sucursales/${suc.id}`}
                    className="p-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded transition-colors"
                    title="Editar sucursal"
                  >
                    <Edit size={14} />
                  </Link>
                  <DeleteEstructuraBtn id={suc.id} tipo="sucursal" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{suc.nombre}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2 min-h-[2.5rem] flex items-start gap-1">
                <MapPin size={14} className="mt-1 shrink-0" />
                {suc.direccion}
              </p>
              <div className="pt-4 border-t border-slate-700/50 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-900/50 rounded-md text-[10px] text-slate-400 border border-slate-700 uppercase tracking-tight">{suc.ciudad.nombre}</span>
                <span className="px-2 py-1 bg-slate-900/50 rounded-md text-[10px] text-slate-400 border border-slate-700 uppercase tracking-tight">{suc.ciudad.estado.nombre}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-500 bg-slate-800/30 rounded-2xl border border-dashed border-slate-700">
            <Search className="mx-auto mb-4 opacity-10" size={48} />
            <p>No se encontraron sucursales que coincidan con tu búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
