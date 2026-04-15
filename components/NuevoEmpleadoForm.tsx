"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, User, FileText, IdCard, Building2, Briefcase, Calendar } from "lucide-react";
import { crearEmpleado, editarEmpleado } from "@/app/actions/empleado";

interface Props {
  departamentos: { id: number; nombre: string }[];
  puestos: { id: string; nombre: string }[];
  sucursales: { id: number; nombre: string }[];
  empleados: { id: number; nombre: string; apaterno: string }[];
  initialData?: {
    id: number;
    nombre: string;
    apaterno: string;
    amaterno: string | null;
    fechaIngreso: Date | string;
    departamentoId: number;
    puestoId: string;
    sucursalId: number;
    gerenteId: number | null;
    salario: number | null;
    telefono: string | null;
  };
}

export default function NuevoEmpleadoForm({ departamentos, puestos, sucursales, empleados, initialData }: Props) {
  const isEdit = !!initialData;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    try {
      const result = isEdit 
        ? await editarEmpleado(initialData.id, formData)
        : await crearEmpleado(formData);
        
      if (result.success) {
        router.push(isEdit ? `/empleados/${initialData.id}` : "/empleados");
        router.refresh();
      } else {
        setError(result.error || "Error desconocido");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex items-center space-x-4 pb-4 border-b border-slate-800">
        <Link 
          href="/empleados" 
          className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold text-white">
          {isEdit ? `Editar: ${initialData.nombre} ${initialData.apaterno}` : "Alta de Nuevo Empleado"}
        </h1>
      </div>

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <form action={handleSubmit} className="space-y-6">
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Columna Izquierda: Identidad */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-blue-400 flex items-center gap-2">
                <User size={18} /> Identidad
              </h2>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">ID Empleado</label>
                <input required name="id" type="number" defaultValue={initialData?.id} disabled={isEdit} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Nombre(s)</label>
                <input required name="nombre" type="text" defaultValue={initialData?.nombre} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Apellido Paterno</label>
                  <input required name="apaterno" type="text" defaultValue={initialData?.apaterno} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Apellido Materno</label>
                  <input name="amaterno" type="text" defaultValue={initialData?.amaterno || ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
              </div>
            </div>

            {/* Columna Derecha: Contacto e Ingreso */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-emerald-400 flex items-center gap-2">
                <Calendar size={18} /> Información de Contacto e Ingreso
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Fecha de Ingreso</label>
                <input required name="fechaIngreso" type="date" defaultValue={initialData?.fechaIngreso ? new Date(initialData.fechaIngreso).toISOString().split('T')[0] : ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all [color-scheme:dark]" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Teléfono (Opcional)</label>
                <input name="telefono" type="tel" defaultValue={initialData?.telefono || ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="811 000 0000" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-8 border-t border-slate-700/50">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Building2 size={16} /> Departamento
                </label>
                <select required name="departamentoId" defaultValue={initialData?.departamentoId} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Seleccione...</option>
                  {departamentos.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Building2 size={16} /> Sucursal
                </label>
                <select required name="sucursalId" defaultValue={initialData?.sucursalId} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Seleccione...</option>
                  {sucursales.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Briefcase size={16} /> Puesto
                </label>
                <select required name="puestoId" defaultValue={initialData?.puestoId} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Seleccione...</option>
                  {puestos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <User size={16} /> Jefe Directo (Opcional)
                </label>
                <select name="gerenteId" defaultValue={initialData?.gerenteId || ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Ninguno</option>
                  {empleados.filter(e => e.id !== initialData?.id).map(e => (
                    <option key={e.id} value={e.id}>{e.nombre} {e.apaterno}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Sueldo Mensual (Opcional)</label>
                <input name="salario" type="number" step="0.01" defaultValue={initialData?.salario ?? ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Dejar vacío para usar sueldo base del puesto" />
              </div>
            </div>
          </div>

          {/* Campo Activo eliminado por no existir en el schema actual */}
        </div>

        <div className="flex justify-end space-x-4">
          <Link 
            href="/empleados" 
            className="px-6 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors font-medium"
          >
            Cancelar
          </Link>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-10 py-3 rounded-lg shadow-lg shadow-blue-500/20 transition-all font-bold flex items-center gap-2"
          >
            {loading ? "Guardando..." : <><Save size={18} /> {isEdit ? "Guardar Cambios" : "Guardar Empleado"}</>}
          </button>
        </div>
      </form>
    </div>
  );
}
