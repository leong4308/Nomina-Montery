"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function eliminarSucursal(id: number) {
  try {
    // Verificar si tiene departamentos
    const hasDeptos = await prisma.departamento.count({ where: { sucursalId: id } });
    if (hasDeptos > 0) {
      return { success: false, error: "No se puede eliminar una sucursal con departamentos asignados. Elimina los departamentos primero." };
    }

    await prisma.sucursal.delete({ where: { id } });
    revalidatePath("/sucursales");
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar sucursal:", error);
    return { success: false, error: "Error al eliminar la sucursal." };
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
