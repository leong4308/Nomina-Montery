"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Building2, MapPin, Users, Hash, ChevronRight } from "lucide-react";
import DeleteEstructuraBtn from "@/components/DeleteEstructuraBtn";
import ClientIcon from "./ClientIcon";

interface Departamento {
  id: number;
  nombre: string;
  sucursales: { nombre: string }[];
  _count: {
    empleados: number;
  };
}

interface Props {
  initialDepartamentos: Departamento[];
}

export default function DepartamentosGrid({ initialDepartamentos }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDepartamentos = initialDepartamentos.filter(depto =>
    depto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    depto.sucursales[0]?.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre de departamento o sucursal..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDepartamentos.length > 0 ? (
          filteredDepartamentos.map(depto => (
            <div key={Number(depto.id)} className="group relative">
              <Link 
                href={`/departamentos/${Number(depto.id)}`}
                className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all overflow-hidden relative block h-full"
              >
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>
                
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <ClientIcon><Building2 size={24} /></ClientIcon>
                  </div>
                  <span className="text-xs font-mono text-slate-500 mr-8 flex items-center gap-1">
                    <Hash size={10} /> {Number(depto.id)}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{depto.nombre}</h2>
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                  <ClientIcon><MapPin size={14} /></ClientIcon>
                  <span className="truncate">Sucursal: {depto.sucursales[0]?.nombre || 'No asignada'}</span>
                </div>

                <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ClientIcon><Users size={16} /></ClientIcon>
                    <span className="text-sm font-medium">{depto._count.empleados} Empleados</span>
                  </div>
                  <div className="text-blue-400 flex items-center gap-1 text-xs font-semibold group-hover:translate-x-1 transition-transform">
                    Ver más <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
              
              <div className="absolute top-4 right-4 z-20">
                <DeleteEstructuraBtn id={Number(depto.id)} tipo="departamento" />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-500 bg-slate-800/30 rounded-2xl border border-dashed border-slate-700">
            <Search className="mx-auto mb-4 opacity-10" size={48} />
            <p>No se encontraron departamentos.</p>
          </div>
        )}
      </div>
    </div>
  );
}
