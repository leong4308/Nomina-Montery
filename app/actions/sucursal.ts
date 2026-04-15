"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function crearSucursal(formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const direccion = formData.get("direccion") as string;
    const ciudadId = parseInt(formData.get("ciudadId") as string);
    const departamentoId = Number(formData.get("departamentoId"));
    const cpRaw = formData.get("codigo_postal") as string;
    const codigo_postal = cpRaw ? parseInt(cpRaw) : null;
    
    // Generar ID manual ya que la tabla no es autoincremental
    const id = Math.floor(Math.random() * 100000);

    await prisma.sucursal.create({
      data: {
        id,
        nombre,
        direccion,
        ciudadId,
        departamentoId,
        codigo_postal
      }
    });

    revalidatePath("/sucursales");
    return { success: true };
  } catch (error) {
    console.error("Error al crear sucursal:", error);
    return { success: false, error: "No se pudo guardar la sucursal" };
  }
}

export async function editarSucursal(id: number, formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const direccion = formData.get("direccion") as string;
    const ciudadId = parseInt(formData.get("ciudadId") as string);
    const departamentoId = Number(formData.get("departamentoId"));
    const cpRaw = formData.get("codigo_postal") as string;
    const codigo_postal = cpRaw ? parseInt(cpRaw) : null;

    await prisma.sucursal.update({
      where: { id },
      data: {
        nombre,
        direccion,
        ciudadId,
        departamentoId,
        codigo_postal
      }
    });

    revalidatePath("/sucursales");
    revalidatePath(`/sucursales/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Error al editar sucursal:", error);
    return { success: false, error: "No se pudo actualizar la sucursal" };
  }
}
