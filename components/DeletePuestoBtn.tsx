"use client";

import { Trash2 } from "lucide-react";
import { eliminarPuesto } from "@/app/actions/puesto";

interface Props {
  id: number;
  hasEmployees: boolean;
}

export default function DeletePuestoBtn({ id, hasEmployees }: Props) {
  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasEmployees) {
      alert("No se puede eliminar un puesto con empleados asignados.");
      return;
    }
    
    if (!confirm("¿Estás seguro de que deseas eliminar este puesto?")) {
      return;
    }

    const result = await eliminarPuesto(id);
    if (!result.success) {
      alert(result.error);
    }
  };

  return (
    <button 
      onClick={handleDelete}
      className={`p-2 rounded-lg transition-all ${
        hasEmployees 
          ? "text-slate-700 cursor-not-allowed" 
          : "text-slate-500 hover:text-rose-500 hover:bg-rose-500/10"
      }`}
      title={hasEmployees ? "No se puede eliminar (tiene empleados)" : "Eliminar Puesto"}
    >
      <Trash2 size={16} />
    </button>
  );
}
