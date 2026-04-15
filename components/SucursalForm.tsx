"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Building, MapPin, Globe } from "lucide-react";
import { crearSucursal, editarSucursal } from "@/app/actions/sucursal";

interface Props {
  ciudades: { id: number; nombre: string }[];
  departamentos: { id: number; nombre: string }[];
  initialData?: {
    id: number;
    nombre: string;
    direccion: string;
    ciudadId: number;
    departamentoId: number;
    codigo_postal: number | null;
  };
}

export default function SucursalForm({ ciudades, departamentos, initialData }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!initialData;

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    try {
      const result = isEdit 
        ? await editarSucursal(initialData.id, formData)
        : await crearSucursal(formData);
        
      if (result.success) {
        router.push("/sucursales");
        router.refresh();
      } else {
        setError(result.error || "Error al guardar");
        setLoading(false);
      }
    } catch (err) {
      setError("Error de conexión");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
        <Link href="/sucursales" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold text-white">
          {isEdit ? `Editar Sucursal: ${initialData.nombre}` : "Nueva Sucursal"}
        </h1>
      </div>

      <form action={handleSubmit} className="space-y-6 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 shadow-xl">
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Building size={16} className="text-blue-400" /> Nombre de la Sucursal
            </label>
            <input 
              required 
              name="nombre" 
              type="text" 
              defaultValue={initialData?.nombre}
              placeholder="Ej. Sucursal Centro"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <MapPin size={16} className="text-emerald-400" /> Dirección Completa
            </label>
            <input 
              required 
              name="direccion" 
              type="text" 
              defaultValue={initialData?.direccion}
              placeholder="Calle, Número, Colonia..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Globe size={16} className="text-purple-400" /> Ciudad / Estado
            </label>
            <select 
              required 
              name="ciudadId"
              defaultValue={initialData?.ciudadId}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option value="">Selecciona una ubicación...</option>
              {ciudades.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Building size={16} className="text-pink-400" /> Departamento Principal
            </label>
            <select 
              required 
              name="departamentoId"
              defaultValue={initialData?.departamentoId}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option value="">Selecciona un departamento...</option>
              {departamentos.map(d => (
                <option key={d.id} value={d.id}>{d.nombre}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <MapPin size={16} className="text-yellow-400" /> Código Postal (Opcional)
            </label>
            <input 
              name="codigo_postal" 
              type="number" 
              defaultValue={initialData?.codigo_postal || ''}
              placeholder="Ej. 64000"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <Link href="/sucursales" className="px-6 py-3 text-slate-400 hover:text-white transition-colors">
            Cancelar
          </Link>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            {loading ? "Guardando..." : <><Save size={18} /> {isEdit ? "Guardar Cambios" : "Guardar Sucursal"}</>}
          </button>
        </div>
      </form>
    </div>
  );
}
