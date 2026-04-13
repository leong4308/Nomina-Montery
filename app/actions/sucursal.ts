"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function crearSucursal(formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const direccion = formData.get("direccion") as string;
    const ciudadId = parseInt(formData.get("ciudadId") as string);

    await prisma.sucursal.create({
      data: {
        nombre,
        direccion,
        ciudadId
      }
    });

    revalidatePath("/sucursales");
    return { success: true };
  } catch (error) {
    console.error("Error al crear sucursal:", error);
    return { success: false, error: "No se pudo guardar la sucursal" };
  }
}
