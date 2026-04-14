"use client";

import { Trash2 } from "lucide-react";
import { eliminarSucursal, eliminarDepartamento } from "@/app/actions/estructura";
import ClientIcon from "./ClientIcon";

interface Props {
  id: number;
  tipo: "sucursal" | "departamento";
}

export default function DeleteEstructuraBtn({ id, tipo }: Props) {
  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!confirm(`¿Estás seguro de que deseas eliminar este ${tipo}? Esta acción no se puede deshacer.`)) {
      return;
    }

    const action = tipo === "sucursal" ? eliminarSucursal : eliminarDepartamento;
    const result = await action(id);

    if (result.success) {
      // La revalidación se maneja en el action
    } else {
      alert(result.error);
    }
  };

  return (
    <button 
      onClick={(e) => handleDelete(e)}
      className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
      title={`Eliminar ${tipo}`}
    >
      <ClientIcon><Trash2 size={16} /></ClientIcon>
    </button>
  );
}
