"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// ── Crear Empleado (equivale a CreateView) ────────────────────────────
export async function crearEmpleado(formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const apellidos = formData.get("apellidos") as string;
    const rfc = (formData.get("rfc") as string) || null;
    const curp = (formData.get("curp") as string) || null;
    const nss = (formData.get("nss") as string) || null;
    const fechaIngreso = new Date(formData.get("fechaIngreso") as string);
    const departamentoId = parseInt(formData.get("departamentoId") as string);
    const puestoId = parseInt(formData.get("puestoId") as string);
    const tipoContrato = formData.get("tipoContrato") as string || null;
    const salarioRaw = formData.get("salario") as string;
    const salario = salarioRaw ? parseFloat(salarioRaw) : null;

    await prisma.empleado.create({
      data: { 
        nombre, 
        apellidos, 
        rfc, 
        curp, 
        nss, 
        fechaIngreso, 
        departamentoId, 
        puestoId, 
        activo: true,
        tipoContrato,
        salario
      },
    });

    revalidatePath("/empleados");
    revalidatePath("/reporte-nomina");
    return { success: true };
  } catch (error: any) {
    console.error("Error al crear empleado:", error);
    if (error.code === "P2002")
      return { success: false, error: "Ya existe un empleado con ese RFC, CURP o NSS" };
    return { success: false, error: "Error interno al guardar" };
  }
}

// ── Editar Empleado (equivale a UpdateView) ───────────────────────────
export async function editarEmpleado(id: number, formData: FormData) {
  try {
    const nombre = formData.get("nombre") as string;
    const apellidos = formData.get("apellidos") as string;
    const rfc = (formData.get("rfc") as string) || null;
    const curp = (formData.get("curp") as string) || null;
    const nss = (formData.get("nss") as string) || null;
    const fechaIngreso = new Date(formData.get("fechaIngreso") as string);
    const departamentoId = parseInt(formData.get("departamentoId") as string);
    const puestoId = parseInt(formData.get("puestoId") as string);
    const activo = formData.get("activo") === "true";
    const tipoContrato = formData.get("tipoContrato") as string || null;
    const salarioRaw = formData.get("salario") as string;
    const salario = salarioRaw ? parseFloat(salarioRaw) : null;

    await prisma.empleado.update({
      where: { id },
      data: { 
        nombre, 
        apellidos, 
        rfc, 
        curp, 
        nss, 
        fechaIngreso, 
        departamentoId, 
        puestoId, 
        activo,
        tipoContrato,
        salario
      },
    });

    revalidatePath("/empleados");
    revalidatePath(`/empleados/${id}`);
    revalidatePath("/reporte-nomina");
    return { success: true };
  } catch (error: any) {
    console.error("Error al editar empleado:", error);
    if (error.code === "P2002")
      return { success: false, error: "Ya existe un empleado con ese RFC, CURP o NSS" };
    return { success: false, error: "Error interno al actualizar" };
  }
}

// ── Eliminar Empleado (equivale a DeleteView) ─────────────────────────
export async function eliminarEmpleado(id: number) {
  try {
    // Primero eliminamos las nóminas relacionadas (integridad referencial)
    await prisma.nomina.deleteMany({ where: { empleadoId: id } });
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
      where: { activo: true },
      include: { puesto: true },
    });

    // Borra nóminas del mismo periodo si ya existen
    await prisma.nomina.deleteMany({ where: { periodo } });

    const data = empleados.map((emp) => {
      // Priorizar el salario individual si existe, sino usar el del puesto
      const salarioBase = emp.salario ? Number(emp.salario) : Number(emp.puesto.salarioBase);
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

    await prisma.nomina.createMany({ data });

    revalidatePath("/reporte-nomina");
    return { success: true, total: data.length };
  } catch (error: any) {
    console.error("Error al generar nómina:", error);
    return { success: false, error: "Error al generar la nómina" };
  }
}
