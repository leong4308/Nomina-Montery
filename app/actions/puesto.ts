"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function crearPuesto(formData: FormData) {
  const id = formData.get("id") as string;
  const nombre = formData.get("nombre") as string;
  const salario_min = parseInt(formData.get("salario_min") as string);
  const salario_max = parseInt(formData.get("salario_max") as string);

  if (!id || !nombre || isNaN(salario_min)) {
    return { success: false, error: "ID, Nombre y salario mínimo son requeridos." };
  }

  try {
    await prisma.puesto.create({
      data: {
        id,
        nombre,
        salario_min,
        salario_max
      },
    });
    revalidatePath("/puestos");
    return { success: true };
  } catch (error) {
    console.error("Error al crear puesto:", error);
    return { success: false, error: "Error al crear el puesto. Tal vez ya existe." };
  }
}

export async function eliminarPuesto(id: string) {
  try {
    // Verificar si hay empleados con este puesto
    const count = await prisma.empleado.count({
      where: { puestoId: id },
    });

    if (count > 0) {
      return { success: false, error: "No se puede eliminar un puesto que tiene empleados asignados." };
    }

    await prisma.puesto.delete({
      where: { id },
    });
    revalidatePath("/puestos");
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar puesto:", error);
    return { success: false, error: "Error al eliminar el puesto." };
  }
}
