import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const empleados = await prisma.empleado.findMany({
      include: {
        departamento: true,
        puesto: true
      }
    })
    return NextResponse.json(empleados)
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener empleados' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const nuevoEmpleado = await prisma.empleado.create({
      data: {
        nombre: data.nombre,
        apaterno: data.apellidos?.split(' ')[0] || '',
        amaterno: data.apellidos?.split(' ').slice(1).join(' ') || '',
        departamentoId: Number(data.departamentoId),
        puestoId: String(data.puestoId),
        fechaIngreso: new Date(data.fechaIngreso),
      }
    })
    return NextResponse.json(nuevoEmpleado)
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear empleado' }, { status: 500 })
  }
}
