ALTER TABLE empleados DISABLE TRIGGER ALL; --DEs

-- 1. Desactivar la restricción de llave foránea de sucursal
ALTER TABLE empleados DROP CONSTRAINT empleados_id_sucursal_fkey;

-- 2. (Opcional) También desactiva la de departamento y puesto si quieres evitar otros errores similares
ALTER TABLE empleados DROP CONSTRAINT empleados_id_departamento_fkey;
ALTER TABLE empleados DROP CONSTRAINT empleados_id_puesto_fkey;
ALTER TABLE empleados DROP CONSTRAINT empleados_id_gerente_fkey;



-- Tabla puestos
CREATE TABLE puestos (
    id_puesto VARCHAR(10) PRIMARY KEY,
    nombre_puesto VARCHAR(35) NOT NULL,
    salario_min INTEGER,
    salario_max INTEGER
);

-- Tabla estados
CREATE TABLE estados (
    id_estado INTEGER PRIMARY KEY,
    nombre_estado VARCHAR(60) NOT NULL
);

-- Tabla departamentos
CREATE TABLE departamentos (
    id_departamento NUMERIC(6) PRIMARY KEY,
    nombre_departamento VARCHAR(30) NOT NULL
);

-- Tabla ciudades
CREATE TABLE ciudades (
    id_ciudad SERIAL PRIMARY KEY,
    nombre_ciudad VARCHAR(40) NOT NULL,
    id_estado INTEGER NOT NULL REFERENCES estados(id_estado)
);

-- Tabla sucursales (con VARCHAR más grande)
CREATE TABLE sucursales (
    id_sucursal INTEGER PRIMARY KEY,
    nombre_sucursal VARCHAR(150) NOT NULL,
    direccion VARCHAR(150) NOT NULL,
    codigo_postal INTEGER,
    id_ciudad INTEGER NOT NULL REFERENCES ciudades(id_ciudad),
    id_departamento NUMERIC(6) NOT NULL REFERENCES departamentos(id_departamento)
);

-- Tabla empleados (con VARCHAR más grande y telefono como texto)
CREATE TABLE empleados (
    id_empleado INTEGER PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL,
    apaterno VARCHAR(60) NOT NULL,
    amaterno VARCHAR(60) NOT NULL,
    telefono VARCHAR(20),
    fecha_contratacion DATE NOT NULL,
    id_puesto VARCHAR(10) NOT NULL REFERENCES puestos(id_puesto),
    id_gerente INTEGER REFERENCES empleados(id_empleado),
    id_departamento NUMERIC(6) NOT NULL REFERENCES departamentos(id_departamento),
    id_sucursal INTEGER NOT NULL REFERENCES sucursales(id_sucursal),
    salario INTEGER NOT NULL
);


---- consultas
SELECT COUNT(*) FROM puestos;        -- debe dar 12
SELECT COUNT(*) FROM estados;        -- debe dar 32
SELECT COUNT(*) FROM departamentos;  -- debe dar 14
SELECT COUNT(*) FROM ciudades;       -- debe dar 48
SELECT COUNT(*) FROM sucursales;     -- debe dar 56 (o el número de filas del CSV)
SELECT COUNT(*) FROM empleados;      -- debe dar ~340


-- Verificar sucursales huérfanas
SELECT DISTINCT id_sucursal FROM empleados
WHERE id_sucursal NOT IN (SELECT id_sucursal FROM sucursales);

-- Verificar departamentos huérfanos
SELECT DISTINCT id_departamento FROM empleados
WHERE id_departamento NOT IN (SELECT id_departamento FROM departamentos);

-- Verificar puestos huérfanos
SELECT DISTINCT id_puesto FROM empleados
WHERE id_puesto NOT IN (SELECT id_puesto FROM puestos);

-- Verificar gerentes huérfanos (id_gerente que no existe en id_empleado)
SELECT DISTINCT id_gerente FROM empleados
WHERE id_gerente IS NOT NULL
  AND id_gerente NOT IN (SELECT id_empleado FROM empleados);


  SELECT DISTINCT id_sucursal FROM empleados
WHERE id_sucursal NOT IN (SELECT id_sucursal FROM sucursales);





SELECT 
    d.id_departamento,
    d.nombre_departamento,
    ROUND(AVG(e.salario)::numeric, 2) AS salario_promedio
FROM empleados e
JOIN departamentos d ON e.id_departamento = d.id_departamento
GROUP BY d.id_departamento, d.nombre_departamento
ORDER BY d.id_departamento;







SELECT 
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS nombre_completo,
    e.fecha_contratacion,
    d.id_departamento,
    d.nombre_departamento,
    FLOOR((CURRENT_DATE - e.fecha_contratacion) / 7) AS semanas_completas
FROM empleados e
JOIN departamentos d ON e.id_departamento = d.id_departamento
WHERE d.id_departamento = 20
ORDER BY semanas_completas DESC, e.apaterno ASC;


--------------------------------------
SELECT 
    d.id_departamento,
    d.nombre_departamento,
    SUM(e.salario) AS gasto_total
FROM empleados e
JOIN departamentos d ON e.id_departamento = d.id_departamento
GROUP BY d.id_departamento, d.nombre_departamento
HAVING SUM(e.salario) > 15000
ORDER BY d.id_departamento;
------------------------------------

SELECT 
    p.id_puesto,
    p.nombre_puesto,
    SUM(e.salario) AS gasto_total
FROM empleados e
JOIN puestos p ON e.id_puesto = p.id_puesto
WHERE p.id_puesto NOT LIKE '%TRAN'
GROUP BY p.id_puesto, p.nombre_puesto
HAVING SUM(e.salario) > 2000
ORDER BY p.id_puesto;

------------------------------------


SELECT 
    p.nombre_puesto AS puesto_empleado,
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS empleado,
    CONCAT(j.nombre, ' ', j.apaterno, ' ', j.amaterno) AS jefe
FROM empleados e
JOIN puestos p ON e.id_puesto = p.id_puesto
LEFT JOIN empleados j ON e.id_gerente = j.id_empleado
ORDER BY j.nombre, e.nombre;

--------------------------------------------

SELECT 
    j.id_empleado,
    CONCAT(j.nombre, ' ', j.apaterno, ' ', j.amaterno) AS jefe,
    COUNT(e.id_empleado) AS empleados_a_cargo
FROM empleados e
JOIN empleados j ON e.id_gerente = j.id_empleado
GROUP BY j.id_empleado, j.nombre, j.apaterno, j.amaterno
ORDER BY empleados_a_cargo DESC;
---------------------------------------

SELECT 
    e.id_empleado,
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS nombre_completo,
    d.nombre_departamento,
    c.nombre_ciudad,
    est.nombre_estado
FROM empleados e
JOIN departamentos d ON e.id_departamento = d.id_departamento
JOIN sucursales s ON e.id_sucursal = s.id_sucursal
JOIN ciudades c ON s.id_ciudad = c.id_ciudad
JOIN estados est ON c.id_estado = est.id_estado
ORDER BY est.nombre_estado, c.nombre_ciudad;

-----------------------------------------------
SELECT 
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS nombre_completo,
    p.nombre_puesto AS puesto,
    d.nombre_departamento AS departamento,
    c.nombre_ciudad AS ciudad,
    est.nombre_estado AS estado
FROM empleados e
JOIN puestos p ON e.id_puesto = p.id_puesto
JOIN departamentos d ON e.id_departamento = d.id_departamento
JOIN sucursales s ON e.id_sucursal = s.id_sucursal
JOIN ciudades c ON s.id_ciudad = c.id_ciudad
JOIN estados est ON c.id_estado = est.id_estado
WHERE e.nombre = 'ÁLVARO' AND e.apaterno = 'FERNÁNDEZ';

----------------------------------------------------------
WITH salario_min_it AS (
    SELECT MIN(salario) AS min_salario
    FROM empleados
    WHERE id_puesto = 'IT_PROG'
)
SELECT 
    e.id_empleado,
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS nombre_completo,
    e.salario
FROM empleados e
WHERE e.salario < (SELECT min_salario FROM salario_min_it)
ORDER BY e.salario;


---------------------------------------------------------
SELECT 
    e.id_empleado,
    CONCAT(e.nombre, ' ', e.apaterno, ' ', e.amaterno) AS empleado,
    p.nombre_puesto AS puesto,
    CONCAT(j.nombre, ' ', j.apaterno, ' ', j.amaterno) AS jefe
FROM empleados e
JOIN puestos p ON e.id_puesto = p.id_puesto
LEFT JOIN empleados j ON e.id_gerente = j.id_empleado
WHERE e.id_empleado NOT IN (SELECT DISTINCT id_gerente FROM empleados WHERE id_gerente IS NOT NULL)
ORDER BY p.nombre_puesto;