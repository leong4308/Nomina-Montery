"use client";

import { useState } from "react";
import { Search, Calendar, Download, Trash2 } from "lucide-react";
import { formatNumber } from "@/lib/format";

interface NominaHistorica {
  id: number;
  periodo: string;
  fechaProcesado: Date;
  salarioBase: number;
  percepciones: number;
  deducciones: number;
  isr: number;
  totalNeto: number;
  empleado: {
    nombre: string;
    apellidos: string;
    departamento: {
      nombre: string;
      sucursal: {
        nombre: string;
      }
    }
  }
}

interface Props {
  data: any[]; // Usamos any por ahora o definimos el tipo exacto de Prisma
}

export default function HistorialNominaTable({ data }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [periodoFilter, setPeriodoFilter] = useState("");

  const periodos = Array.from(new Set(data.map(item => item.periodo))).sort();

  const filteredData = data.filter(item => {
    const fullName = `${item.empleado.nombre} ${item.empleado.apellidos}`.toLowerCase();
    const matchesSearch = fullName.includes(searchTerm.toLowerCase());
    const matchesPeriodo = periodoFilter ? item.periodo === periodoFilter : true;
    return matchesSearch && matchesPeriodo;
  });

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre de empleado..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1">
          <Calendar size={14} className="text-slate-500" />
          <select
            className="bg-transparent text-white focus:outline-none py-1.5 text-sm w-48"
            value={periodoFilter}
            onChange={(e) => setPeriodoFilter(e.target.value)}
          >
            <option value="">Todos los Periodos Guardados</option>
            {periodos.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden backdrop-blur-sm shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Empleado / Fecha Registro</th>
                <th className="px-6 py-4 font-medium">Periodo / Ubicación</th>
                <th className="px-6 py-4 font-medium text-right">Sueldo Base</th>
                <th className="px-6 py-4 font-medium text-right text-emerald-400">Extras</th>
                <th className="px-6 py-4 font-medium text-right text-rose-400">Deducciones</th>
                <th className="px-6 py-4 font-medium text-right text-blue-400">Neto Pagado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredData.length > 0 ? filteredData.map(r => (
                <tr key={r.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{r.empleado.nombre} {r.empleado.apellidos}</div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                      <Calendar size={10} /> {new Date(r.fechaProcesado).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-blue-400 font-bold uppercase">{r.periodo}</div>
                    <div className="text-[11px] text-slate-400">{r.empleado.departamento.sucursal.nombre}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-300 font-mono text-sm">${formatNumber(r.salarioBase)}</td>
                  <td className="px-6 py-4 text-right text-emerald-400/90 font-mono text-sm">+${formatNumber(r.percepciones)}</td>
                  <td className="px-6 py-4 text-right text-rose-400/90 font-mono text-sm">-${formatNumber(r.deducciones)}</td>
                  <td className="px-6 py-4 text-right font-black text-blue-400 font-mono text-base">${formatNumber(r.totalNeto)}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <Calendar size={48} className="opacity-10" />
                      <p>No hay registros históricos para los criterios seleccionados.</p>
                      <p className="text-xs">Usa el botón "Procesar Nómina en BD" para guardar registros aquí.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
