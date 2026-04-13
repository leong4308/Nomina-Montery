"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function crearPuesto(formData: FormData) {
  const nombre = formData.get("nombre") as string;
  const salarioBase = parseFloat(formData.get("salarioBase") as string);

  if (!nombre || isNaN(salarioBase)) {
    return { success: false, error: "Nombre y salario base son requeridos." };
  }

  try {
    await prisma.puesto.create({
      data: {
        nombre,
        salarioBase,
      },
    });
    revalidatePath("/puestos");
    revalidatePath("/empleados/nuevo");
    return { success: true };
  } catch (error) {
    console.error("Error al crear puesto:", error);
    return { success: false, error: "Error al crear el puesto. Tal vez ya existe." };
  }
}

export async function eliminarPuesto(id: number) {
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
