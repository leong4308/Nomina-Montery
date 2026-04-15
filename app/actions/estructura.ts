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
export async function crearSucursal(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    const nombre = formData.get("nombre") as string;
    const direccion = formData.get("direccion") as string;
    const ciudadId = Number(formData.get("ciudadId"));
    const departamentoId = Number(formData.get("departamentoId"));

    await prisma.sucursal.create({
      data: { id, nombre, direccion, ciudadId, departamentoId }
    });
    revalidatePath("/sucursales");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Error al crear sucursal." };
  }
}

export async function crearDepartamento(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    const nombre = formData.get("nombre") as string;

    await prisma.departamento.create({
      data: { id, nombre }
    });
    revalidatePath("/departamentos");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Error al crear departamento." };
  }
}

export async function crearPuesto(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    const nombre = formData.get("nombre") as string;
    const salario_min = Number(formData.get("salario_min"));
    const salario_max = Number(formData.get("salario_max"));

    await prisma.puesto.create({
      data: { id, nombre, salario_min, salario_max }
    });
    revalidatePath("/puestos");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Error al crear puesto." };
  }
}
