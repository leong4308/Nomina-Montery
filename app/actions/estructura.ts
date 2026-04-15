"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function eliminarSucursal(id: number) {
  try {
    // 1. Verificar si tiene empleados directamente vinculados
    const countEmpleados = await prisma.empleado.count({ where: { sucursalId: id } });
    if (countEmpleados > 0) {
      return { success: false, error: `No se puede eliminar: Esta sucursal tiene ${countEmpleados} empleados asignados. Muévelos antes de continuar.` };
    }

    // 2. Intentar eliminar
    await prisma.sucursal.delete({ where: { id } });
    revalidatePath("/sucursales");
    return { success: true };
  } catch (error: any) {
    console.error("Error al eliminar sucursal:", error);
    // Errores de restricción de llave foránea (P2003)
    if (error.code === 'P2003') {
      return { success: false, error: "No se puede eliminar: Esta sucursal está siendo referenciada por otros registros (Departamentos o Empleados)." };
    }
    return { success: false, error: "Error interno al intentar eliminar la sucursal." };
  }
}

export async function eliminarDepartamento(id: number) {
  try {
    // Verificar si tiene empleados
    const hasEmpleados = await prisma.empleado.count({ where: { departamentoId: id } });
    if (hasEmpleados > 0) {
      return { success: false, error: "No se puede eliminar un departamento con empleados. Mueve o elimina los empleados primero." };
    }

    await prisma.departamento.delete({ where: { id } });
    revalidatePath("/departamentos");
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar departamento:", error);
    return { success: false, error: "Error al eliminar el departamento." };
  }
}
