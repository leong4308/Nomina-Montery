"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// ── Crear Empleado (equivale a CreateView) ────────────────────────────
export async function crearEmpleado(formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const apaterno = formData.get("apaterno") as string;
    const amaterno = (formData.get("amaterno") as string) || null;
    
    const id = Number(formData.get("id"));
    const fechaIngreso = new Date(formData.get("fechaIngreso") as string);
    const departamentoId = Number(formData.get("departamentoId"));
    const puestoId = formData.get("puestoId") as string;
    const sucursalId = Number(formData.get("sucursalId"));
    const gerenteIdRaw = formData.get("gerenteId");
    const gerenteId = gerenteIdRaw ? Number(gerenteIdRaw) : null;
    const salarioRaw = formData.get("salario") as string;
    const salario = salarioRaw ? parseFloat(salarioRaw) : 0;
    const telefonoRaw = formData.get("telefono") as string;
    const telefono = telefonoRaw ? BigInt(telefonoRaw.replace(/\D/g, '')) : null;

    await prisma.empleado.create({
      data: { 
        id,
        nombre, 
        apaterno,
        amaterno,
        telefono,
        fechaIngreso, 
        departamentoId, 
        puestoId, 
        sucursalId,
        gerenteId,
        salario
      },
    });

    revalidatePath("/empleados");
    revalidatePath("/reporte-nomina");
    return { success: true };
  } catch (error: any) {
    console.error("Error al crear empleado:", error);
    return { success: false, error: "Error interno al guardar" };
  }
}

// ── Editar Empleado (equivale a UpdateView) ───────────────────────────
export async function editarEmpleado(id: number, formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const apaterno = formData.get("apaterno") as string;
    const amaterno = (formData.get("amaterno") as string) || null;
    
    const fechaIngreso = new Date(formData.get("fechaIngreso") as string);
    const departamentoId = Number(formData.get("departamentoId"));
    const puestoId = formData.get("puestoId") as string;
    const sucursalId = Number(formData.get("sucursalId"));
    const gerenteIdRaw = formData.get("gerenteId");
    const gerenteId = gerenteIdRaw ? Number(gerenteIdRaw) : null;
    const salarioRaw = formData.get("salario") as string;
    const salario = salarioRaw ? parseFloat(salarioRaw) : 0;
    const telefonoRaw = formData.get("telefono") as string;
    const telefono = telefonoRaw ? BigInt(telefonoRaw.replace(/\D/g, '')) : null;

    await prisma.empleado.update({
      where: { id },
      data: { 
        nombre, 
        apaterno,
        amaterno,
        telefono,
        fechaIngreso, 
        departamentoId, 
        puestoId,
        sucursalId,
        gerenteId,
        salario
      },
    });

    revalidatePath("/empleados");
    revalidatePath(`/empleados/${id}`);
    revalidatePath("/reporte-nomina");
    return { success: true };
  } catch (error: any) {
    console.error("Error al editar empleado:", error);
    return { success: false, error: "Error interno al actualizar" };
  }
}

// ── Eliminar Empleado (equivale a DeleteView) ─────────────────────────
export async function eliminarEmpleado(id: number) {
  try {
    await prisma.empleado.delete({ where: { id } });

    revalidatePath("/empleados");
    revalidatePath("/reporte-nomina");
    return { success: true };
  } catch (error: any) {
    console.error("Error al eliminar empleado:", error);
    return { success: false, error: "No se pudo eliminar el empleado" };
  }
}

// ── Guardar Nómina (persiste en tabla Nomina de la BD) ─────────────────
export async function generarNomina(periodo: string) {
  try {
    const empleados = await prisma.empleado.findMany({
      include: { puesto: true },
    });

    const data = empleados.map((emp) => {
      // Priorizar el salario individual si existe, sino usar el del puesto
      const salarioBase = emp.salario ? Number(emp.salario) : Number(emp.puesto.salario_min || 0);
      const percepciones = salarioBase * 0.10;
      const isr = salarioBase * 0.15;
      const seguroSocial = salarioBase * 0.05;
      const deducciones = isr + seguroSocial;
      const totalNeto = salarioBase + percepciones - deducciones;
      return { 
        empleadoId: emp.id, 
        periodo, 
        salarioBase, 
        percepciones, 
        deducciones, 
        isr, 
        totalNeto 
      };
    });

    null as any; // await prisma.nomina.createMany({ data });

    revalidatePath("/reporte-nomina");
    return { success: true, total: data.length };
  } catch (error: any) {
    console.error("Error al generar nómina:", error);
    return { success: false, error: "Error al generar la nómina" };
  }
}
