"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, User, FileText, IdCard, Building2, Briefcase, Calendar } from "lucide-react";
import { crearEmpleado, editarEmpleado } from "@/app/actions/empleado";

interface Props {
  departamentos: { id: number; nombre: string }[];
  puestos: { id: number; nombre: string }[];
  initialData?: any; // Datos del empleado si estamos editando
}

export default function NuevoEmpleadoForm({ departamentos, puestos, initialData }: Props) {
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
          {isEdit ? `Editar: ${initialData.nombre} ${initialData.apellidos}` : "Alta de Nuevo Empleado"}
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
            {/* Datos Personales */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-blue-400 flex items-center gap-2">
                <User size={18} /> Datos Personales
              </h2>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Nombre(s)</label>
                <input required name="nombre" type="text" defaultValue={initialData?.nombre} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Apellidos</label>
                <input required name="apellidos" type="text" defaultValue={initialData?.apellidos} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">RFC</label>
                <input name="rfc" type="text" maxLength={13} defaultValue={initialData?.rfc} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all uppercase" placeholder="ABCD123456XXX" />
              </div>
            </div>

            {/* Datos Fiscales y Laborales */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-emerald-400 flex items-center gap-2">
                <FileText size={18} /> Identificadores
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">CURP</label>
                <input name="curp" type="text" maxLength={18} defaultValue={initialData?.curp} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">NSS (Seguro Social)</label>
                <input name="nss" type="text" maxLength={11} defaultValue={initialData?.nss} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Fecha de Ingreso</label>
                <input required name="fechaIngreso" type="date" defaultValue={initialData?.fechaIngreso ? new Date(initialData.fechaIngreso).toISOString().split('T')[0] : ''} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all [color-scheme:dark]" />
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
                <label className="text-sm font-medium text-slate-300">Tipo de Contrato (PDF)</label>
                <select name="tipoContrato" defaultValue={initialData?.tipoContrato} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Seleccione...</option>
                  <option value="Permanente">Permanente</option>
                  <option value="Temporal">Temporal</option>
                  <option value="Honorarios">Honorarios</option>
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
                <label className="text-sm font-medium text-slate-300">Sueldo Mensual (Opcional)</label>
                <input name="salario" type="number" step="0.01" defaultValue={initialData?.salario} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Dejar vacío para usar sueldo base del puesto" />
              </div>
            </div>
          </div>

          {isEdit && (
            <div className="mt-8 pt-8 border-t border-slate-700/50">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="activo" value="true" defaultChecked={initialData?.activo} className="w-5 h-5 accent-blue-500" />
                <span className="text-slate-300 font-medium">Empleado Activo</span>
              </label>
            </div>
          )}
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
