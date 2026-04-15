"use client";

import { useState, useRef } from "react";
import { Plus } from "lucide-react";
import { crearPuesto } from "@/app/actions/puesto";

export default function NuevoPuestoForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    try {
      const result = await crearPuesto(formData);
      if (result.success) {
        formRef.current?.reset();
      } else {
        setError(result.error || "Error al crear el puesto");
      }
    } catch (err) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl sticky top-8">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Plus className="text-blue-400" size={20} /> Nuevo Puesto
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-sm">
          {error}
        </div>
      )}

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">ID del Puesto</label>
          <input 
            required 
            name="id" 
            type="text" 
            placeholder="Ej. IT_PROG"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Nombre del Puesto</label>
          <input 
            required 
            name="nombre" 
            type="text" 
            placeholder="Ej. Gerente, Mecánico, Vendedor"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Mínimo</label>
            <input 
              required 
              name="salario_min" 
              type="number" 
              placeholder="0"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Máximo</label>
            <input 
              required 
              name="salario_max" 
              type="number" 
              placeholder="0"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            />
          </div>
        </div>
        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
        >
          {loading ? "Creando..." : <><Plus size={18} /> Crear Puesto</>}
        </button>
      </form>
    </div>
  );
}
