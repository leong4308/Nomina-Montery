"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { eliminarEmpleado } from "@/app/actions/empleado";

interface Empleado {
  id: number;
  nombre: string;
  apellidos: string;
  activo: boolean;
  departamento: { id: number; nombre: string };
  puesto: { id: string; nombre: string };
  tipoContrato: string | null;
}

interface Props {
  initialEmpleados: Empleado[];
  departamentos: { id: number; nombre: string }[];
}

export default function EmpleadoTable({ initialEmpleados, departamentos }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [departamentoFilter, setDepartamentoFilter] = useState("");
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const handleDelete = async (id: number, nombre: string) => {
    if (confirm(`¿Estás seguro de que deseas eliminar a ${nombre}? Esta acción no se puede deshacer.`)) {
      setIsDeleting(id);
      const result = await eliminarEmpleado(id);
      if (result.success) {
        // En Next.js App Router, revalidatePath en la acción actualizará los datos.
        // Pero para feedback inmediato podrías manejar estado local si fuera necesario.
      } else {
        alert(result.error);
      }
      setIsDeleting(null);
    }
  };

  const empleadosFiltrados = initialEmpleados.filter((emp) => {
    const cumpleBusqueda =
      emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.apellidos.toLowerCase().includes(searchTerm.toLowerCase());
    const cumpleDepartamento = departamentoFilter
      ? emp.departamento.id === parseInt(departamentoFilter)
      : true;

    return cumpleBusqueda && cumpleDepartamento;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-slate-800 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Consultar Empleados</h1>
          <p className="text-slate-400 mt-1">Busca y filtra el personal de nómina.</p>
        </div>
        <Link
          suppressHydrationWarning
          href="/empleados/nuevo"
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-blue-500/20 transition-all font-medium flex items-center gap-2 whitespace-nowrap"
        >
          <Plus size={18} /> Nuevo Empleado
        </Link>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col md:flex-row gap-4">
        <div suppressHydrationWarning className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre o apellido..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none md:w-64"
          value={departamentoFilter}
          onChange={(e) => setDepartamentoFilter(e.target.value)}
        >
          <option value="">Todos los Departamentos</option>
          {departamentos.map((d) => (
            <option key={d.id} value={d.id}>
              {d.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden backdrop-blur-sm shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/80 text-slate-400 text-sm uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Nombre Completo</th>
                <th className="px-6 py-4 font-medium">Departamento</th>
                <th className="px-6 py-4 font-medium">Puesto</th>
                <th className="px-6 py-4 font-medium">Contrato</th>
                <th className="px-6 py-4 font-medium">Estado</th>
                <th className="px-6 py-4 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {empleadosFiltrados.length > 0 ? (
                empleadosFiltrados.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-700/30 transition-colors group">
                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">#{emp.id}</td>
                    <td className="px-6 py-4 font-medium text-white">
                      <Link href={`/empleados/${emp.id}`} className="hover:text-blue-400 transition-colors">
                        {emp.nombre} {emp.apellidos}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{emp.departamento.nombre}</td>
                    <td className="px-6 py-4 text-slate-300">{emp.puesto.nombre}</td>
                    <td className="px-6 py-4 text-slate-400 italic text-sm">{emp.tipoContrato || "N/A"}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          emp.activo
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        }`}
                      >
                        {emp.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          suppressHydrationWarning
                          href={`/empleados/${emp.id}`} 
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all transform hover:scale-110"
                          title="Ver Detalle"
                        >
                          <Eye size={18} />
                        </Link>
                        <Link 
                          suppressHydrationWarning
                          href={`/empleados/${emp.id}/editar`} 
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all transform hover:scale-110"
                          title="Editar"
                        >
                          <Edit size={18} />
                        </Link>
                        <button 
                          suppressHydrationWarning
                          onClick={() => handleDelete(emp.id, `${emp.nombre} ${emp.apellidos}`)}
                          disabled={isDeleting === emp.id}
                          className="p-2 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all transform hover:scale-110 disabled:opacity-50"
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    No se encontraron empleados con los criterios de búsqueda.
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
