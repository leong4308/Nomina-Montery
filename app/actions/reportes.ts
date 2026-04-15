"use server";
import { prisma } from "@/lib/db";

export async function getSalarioPromedio() {
  /**
   * FACT: id_departamento es Decimal en la BD y AVG devuelve Decimal.
   * Next.js no puede serializar Decimal. 
   * SOLUCION: Cast a ::int y ::float directamente en SQL.
   */
  return await prisma.$queryRaw`
    SELECT 
      d.id_departamento::int as id, 
      d.nombre_departamento as nombre, 
      ROUND(AVG(e.salario), 2)::float as promedio
    FROM departamentos d
    JOIN empleados e ON d.id_departamento = e.id_departamento
    GROUP BY d.id_departamento, d.nombre_departamento
    ORDER BY d.id_departamento;
  `;
}

export async function getReporteAntiguedad() {
  /**
   * FACT: id_departamento es Decimal y causa errores de serialización.
   * SOLUCION: Cast a ::int en la raíz de la consulta.
   */
  return await prisma.$queryRaw`
    SELECT 
      e.id_empleado as id, 
      e.nombre || ' ' || e.apaterno || ' ' || COALESCE(e.amaterno, '') as nombre_completo,
      e.fecha_contratacion,
      d.id_departamento::int as id_departamento, 
      d.nombre_departamento,
      FLOOR(EXTRACT(DAY FROM (AGE(CURRENT_DATE, e.fecha_contratacion))) / 7)::int as semanas
    FROM empleados e
    JOIN departamentos d ON e.id_departamento = d.id_departamento
    WHERE d.id_departamento = 20
    ORDER BY semanas DESC, e.apaterno ASC;
  `;
}

export async function getGastoDepartamentos() {
  /**
   * FACT: SUM() e id_departamento son Decimal.
   * SOLUCION: Cast ::int para evitar errores de serialización.
   */
  return await prisma.$queryRaw`
    SELECT 
      d.id_departamento::int as id, 
      d.nombre_departamento as nombre, 
      SUM(e.salario)::int as gasto_total
    FROM departamentos d
    JOIN empleados e ON d.id_departamento = e.id_departamento
    GROUP BY d.id_departamento, d.nombre_departamento
    HAVING SUM(e.salario) > 15000
    ORDER BY d.id_departamento;
  `;
}

export async function getGastoPuestos() {
  /**
   * FACT: SUM() e id_puesto pueden causar conflictos de tipo.
   * SOLUCION: Cast ::int al resultado de SUM.
   */
  return await prisma.$queryRaw`
    SELECT 
      p.id_puesto as id, 
      p.nombre_puesto as nombre, 
      SUM(e.salario)::int as gasto_total
    FROM puestos p
    JOIN empleados e ON p.id_puesto = e.id_puesto
    WHERE p.id_puesto NOT LIKE '%TRAN'
    GROUP BY p.id_puesto, p.nombre_puesto
    HAVING SUM(e.salario) > 2000
    ORDER BY p.id_puesto;
  `;
}

export async function getReporteJefe() {
  return await prisma.$queryRaw`
    SELECT 
      p.nombre_puesto as puesto,
      e.nombre || ' ' || e.apaterno as colaborador,
      j.nombre || ' ' || j.apaterno as jefe
    FROM empleados e
    JOIN puestos p ON e.id_puesto = p.id_puesto
    LEFT JOIN empleados j ON e.id_gerente = j.id_empleado
    ORDER BY jefe ASC, colaborador ASC;
  `;
}

export async function getReporteSubordinados() {
  return await prisma.$queryRaw`
    SELECT 
      j.nombre || ' ' || j.apaterno as jefe,
      COUNT(e.id_empleado)::int as cantidad
    FROM empleados j
    JOIN empleados e ON e.id_gerente = j.id_empleado
    GROUP BY j.id_empleado, j.nombre, j.apaterno
    ORDER BY cantidad DESC;
  `;
}

export async function getReporteGeografico() {
  return await prisma.$queryRaw`
    SELECT 
      e.id_empleado as id,
      e.nombre || ' ' || e.apaterno as nombre,
      d.nombre_departamento as departamento,
      c.nombre_ciudad as ciudad,
      es.nombre_estado as estado
    FROM empleados e
    JOIN departamentos d ON e.id_departamento = d.id_departamento
    JOIN sucursales s ON e.id_sucursal = s.id_sucursal
    JOIN ciudades c ON s.id_ciudad = c.id_ciudad
    JOIN estados es ON c.id_estado = es.id_estado
    ORDER BY estado ASC, ciudad ASC;
  `;
}

export async function buscarFicha(query: string) {
  /**
   * FACT: Buscador flexible que permite encontrar empleados con un solo nombre o apellido.
   * SOLUCION: Usar ILIKE con comodines para coincidencia parcial.
   */
  const searchTerm = `%${query}%`;
  return await prisma.$queryRaw`
    SELECT 
      e.id_empleado::int as id,
      e.nombre, e.apaterno, e.amaterno,
      p.nombre_puesto as puesto,
      d.nombre_departamento as departamento,
      c.nombre_ciudad as ciudad,
      es.nombre_estado as estado
    FROM empleados e
    JOIN puestos p ON e.id_puesto = p.id_puesto
    JOIN departamentos d ON e.id_departamento = d.id_departamento
    JOIN sucursales s ON e.id_sucursal = s.id_sucursal
    JOIN ciudades c ON s.id_ciudad = c.id_ciudad
    JOIN estados es ON c.id_estado = es.id_estado
    WHERE e.nombre ILIKE ${searchTerm} 
       OR e.apaterno ILIKE ${searchTerm}
       OR e.amaterno ILIKE ${searchTerm}
    LIMIT 10;
  `;
}

export async function getSueldosBajos() {
  return await prisma.$queryRaw`
    SELECT 
      e.id_empleado as id,
      e.nombre,
      e.apaterno,
      e.salario,
      p.nombre_puesto as puesto
    FROM empleados e
    JOIN puestos p ON e.id_puesto = p.id_puesto
    WHERE e.salario < (
      SELECT MIN(salario)
      FROM empleados
      WHERE id_puesto = 'IT_PROG'
    )
    ORDER BY e.salario ASC;
  `;
}

export async function getEmpleadosSinSubordinados() {
  return await prisma.$queryRaw`
    SELECT 
      e.id_empleado as id,
      e.nombre || ' ' || e.apaterno as nombre,
      p.nombre_puesto as puesto,
      j.nombre || ' ' || j.apaterno as jefe
    FROM empleados e
    JOIN puestos p ON e.id_puesto = p.id_puesto
    LEFT JOIN empleados j ON e.id_gerente = j.id_empleado
    WHERE e.id_empleado NOT IN (
      SELECT DISTINCT id_gerente 
      FROM empleados 
      WHERE id_gerente IS NOT NULL
    )
    ORDER BY p.nombre_puesto ASC;
  `;
}
