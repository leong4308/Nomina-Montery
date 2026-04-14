"use client";

import { useState } from "react";
import { Play, CheckCircle2 } from "lucide-react";
import { generarNomina } from "@/app/actions/empleado";

export default function ProcesarNominaBtn() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleProcesar = async () => {
    const periodo = prompt("Ingrese el periodo de nómina (ej. Quincena 1 - Abril 2026):", `Quincena ${new Date().getDate() <= 15 ? '1' : '2'} - ${new Date().toLocaleString('es-MX', { month: 'long', year: 'numeric' })}`);
    
    if (periodo) {
      setLoading(true);
      const result = await generarNomina(periodo);
      if (result.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        alert(`¡Éxito! Se han generado ${result.total} registros de nómina para el periodo: ${periodo}`);
      } else {
        alert(result.error);
      }
      setLoading(false);
    }
  };

  return (
    <button 
      suppressHydrationWarning
      onClick={handleProcesar}
      disabled={loading}
      className={`px-6 py-2.5 rounded-lg shadow-lg transition-all font-medium flex items-center gap-2 ${
        success 
          ? "bg-emerald-600 text-white" 
          : "bg-slate-700 hover:bg-slate-600 text-white border border-slate-600"
      }`}
    >
      {loading ? (
        <span className="animate-spin mr-2">⏳</span>
      ) : success ? (
        <CheckCircle2 size={18} />
      ) : (
        <Play size={18} className="fill-current" />
      )}
      {loading ? "Procesando..." : success ? "Nómina Guardada" : "Procesar Nómina en BD"}
    </button>
  );
}
