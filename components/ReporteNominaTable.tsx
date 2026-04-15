"use client";

import { useState } from "react";
import { Search, Filter, Calendar } from "lucide-react";
import ExportPDFButton from "./ExportPDFButton";
import { formatNumber } from "@/lib/format";

interface NominaItem {
  id: number;
  nombre: string;
  apellidos: string;
  puestoNombre: string;
  departamentoNombre: string;
  sucursalNombre: string;
  periodo: string;
  salarioBase: number;
  percepciones: number;
  deducciones: number;
  isr: number;
  totalNeto: number;
}

interface Props {
  data: NominaItem[];
  departamentos: { id: number; nombre: string }[];
  sucursales: { id: number; nombre: string }[];
}

export default function ReporteNominaTable({ data, departamentos, sucursales }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [deptoFilter, setDeptoFilter] = useState("");
  const [sucursalFilter, setSucursalFilter] = useState("");
  const [periodoFilter, setPeriodoFilter] = useState("");

  // Obtener periodos únicos de la data
  const periodos = Array.from(new Set(data.map(item => item.periodo))).sort();

  const filteredData = data.filter(item => {
    const matchesSearch = (item.nombre + " " + item.apellidos).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepto = deptoFilter ? item.departamentoNombre === deptoFilter : true;
    const matchesSucursal = sucursalFilter ? item.sucursalNombre === sucursalFilter : true;
    const matchesPeriodo = periodoFilter ? item.periodo === periodoFilter : true;
    return matchesSearch && matchesDepto && matchesSucursal && matchesPeriodo;
  });

  const GranTotal = filteredData.reduce((acc, curr) => acc + curr.totalNeto, 0);

  return (
    <div className="space-y-6">
      {/* Resumen dinámico */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col justify-center items-center">
          <span className="text-slate-400 text-sm font-medium mb-1">Empleados en Reporte</span>
          <span className="text-4xl font-black text-white">{filteredData.length}</span>
        </div>
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col justify-center items-center">
          <span className="text-slate-400 text-sm font-medium mb-1">Total Percepciones</span>
          <span className="text-3xl font-black text-emerald-400">${formatNumber(filteredData.reduce((a, b) => a + b.percepciones, 0))}</span>
        </div>
        <div className="bg-linear-to-br from-purple-900/50 to-indigo-900/50 p-6 rounded-xl border border-purple-500/30 flex flex-col justify-center items-center relative overflow-hidden">
          <span className="text-purple-200 text-sm font-medium mb-1 relative z-10">Nómina Total Neta</span>
          <span className="text-4xl font-black text-white relative z-10">${formatNumber(GranTotal)}</span>
        </div>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col xl:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar empleado..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1">
            <Filter size={14} className="text-slate-500" />
            <select
              className="bg-transparent text-white focus:outline-none py-1.5 text-sm w-36"
              value={deptoFilter}
              onChange={(e) => setDeptoFilter(e.target.value)}
            >
              <option value="">Departamentos</option>
              {departamentos.map(d => <option key={d.id} value={d.nombre}>{d.nombre}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1">
            <Filter size={14} className="text-slate-500" />
            <select
              className="bg-transparent text-white focus:outline-none py-1.5 text-sm w-36"
              value={sucursalFilter}
              onChange={(e) => setSucursalFilter(e.target.value)}
            >
              <option value="">Sucursales</option>
              {sucursales.map(s => <option key={s.id} value={s.nombre}>{s.nombre}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1">
            <Calendar size={14} className="text-slate-500" />
            <select
              className="bg-transparent text-white focus:outline-none py-1.5 text-sm w-36"
              value={periodoFilter}
              onChange={(e) => setPeriodoFilter(e.target.value)}
            >
              <option value="">Todos los Periodos</option>
              {periodos.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="h-8 w-px bg-slate-700 mx-1 hidden xl:block"></div>
          <ExportPDFButton data={filteredData} />
        </div>
      </div>

      {/* Tabla Desglosada */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden backdrop-blur-sm shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/80 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Empleado / Periodo</th>
                <th className="px-6 py-4 font-medium">Sucursal / Depto</th>
                <th className="px-6 py-4 font-medium text-right">Sueldo Base</th>
                <th className="px-6 py-4 font-medium text-right text-emerald-400">Extras</th>
                <th className="px-6 py-4 font-medium text-right text-rose-400">ISR (15%)</th>
                <th className="px-6 py-4 font-medium text-right text-rose-400">Deducciones</th>
                <th className="px-6 py-4 font-medium text-right text-blue-400">Neto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredData.map(r => (
                <tr key={r.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{r.nombre} {r.apellidos}</div>
                    <div className="text-[10px] text-blue-400 font-bold uppercase">{r.periodo}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-300">{r.sucursalNombre}</div>
                    <div className="text-xs text-slate-500">{r.departamentoNombre}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-300">${formatNumber(r.salarioBase)}</td>
                  <td className="px-6 py-4 text-right text-emerald-400/90">+${formatNumber(r.percepciones)}</td>
                  <td className="px-6 py-4 text-right text-rose-400/90">-${formatNumber(r.isr)}</td>
                  <td className="px-6 py-4 text-right text-rose-400/90">-${formatNumber(r.deducciones)}</td>
                  <td className="px-6 py-4 text-right font-bold text-blue-400">${formatNumber(r.totalNeto)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
