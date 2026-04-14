import { prisma } from '../../lib/db';
import ExportPDFButton from '../../components/ExportPDFButton';
import ProcesarNominaBtn from '../../components/ProcesarNominaBtn';
import ReporteNominaTable from '../../components/ReporteNominaTable';
import HistorialNominaTable from '../../components/HistorialNominaTable';
import Link from 'next/link';
import { Calculator, History } from 'lucide-react';

export default async function ReporteNomina({
  searchParams
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  const { tab = 'generar' } = await searchParams;

  const [empleadosData, departamentos, sucursales, nominasHistoricas] = await Promise.all([
    prisma.empleado.findMany({
      include: {
        puesto: true,
        departamento: {
          include: {
            sucursal: true
          }
        }
      }
    }),
    prisma.departamento.findMany(),
    prisma.sucursal.findMany(),
    prisma.nomina.findMany({
      include: {
        empleado: {
          include: {
            departamento: {
              include: { sucursal: true }
            }
          }
        }
      },
      orderBy: { fechaProcesado: 'desc' }
    })
  ]);

  const nominasHistoricasSerializadas = nominasHistoricas.map(n => ({
    ...n,
    salarioBase: Number(n.salarioBase),
    percepciones: Number(n.percepciones),
    deducciones: Number(n.deducciones),
    isr: Number(n.isr),
    totalNeto: Number(n.totalNeto),
  }));

  const periodoActual = `Quincena ${new Date().getDate() <= 15 ? '1' : '2'} - ${new Date().toLocaleString('es-MX', { month: 'long', year: 'numeric' })}`;

  const reportes = empleadosData.map(emp => {
    const salarioBase = emp.salario ? Number(emp.salario) : Number(emp.puesto.salarioBase);

    // Cálculos de nómina reales (usando los mismos porcentajes de referencia)
    const percepciones = salarioBase * 0.10; // Bono del 10%
    const isr = salarioBase * 0.15; // ISR 15% simulado
    const seguroSocial = salarioBase * 0.05; // IMSS 5%
    const deducciones = isr + seguroSocial;
    const totalNeto = salarioBase + percepciones - deducciones;

    return {
      id: emp.id,
      nombre: emp.nombre,
      apellidos: emp.apellidos,
      puestoNombre: emp.puesto.nombre,
      departamentoNombre: emp.departamento.nombre,
      sucursalNombre: emp.departamento.sucursal.nombre,
      periodo: periodoActual,
      salarioBase,
      percepciones,
      isr,
      deducciones,
      totalNeto
    };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-bold text-white">Módulo de Nómina</h1>
          <p className="text-slate-400 mt-1">Refaccionaria Monterrey - Gestión Integral</p>
        </div>

        <div className="flex bg-slate-900/50 p-1 rounded-xl border border-slate-700">
          <Link
            suppressHydrationWarning
            href="/reporte-nomina?tab=generar"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'generar'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
          >
            <Calculator size={16} />
            Generar Nómina
          </Link>
          <Link
            suppressHydrationWarning
            href="/reporte-nomina?tab=historial"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'historial'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
          >
            <History size={16} />
            Historial de Pagos
          </Link>
        </div>

        <div className={`flex gap-3 ${tab === 'generar' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <ProcesarNominaBtn />
        </div>
      </div>

      {tab === 'generar' ? (
        <ReporteNominaTable
          data={reportes}
          departamentos={departamentos.map(d => ({ id: d.id, nombre: d.nombre }))}
          sucursales={sucursales.map(s => ({ id: s.id, nombre: s.nombre }))}
        />
      ) : (
        <HistorialNominaTable data={nominasHistoricasSerializadas} />
      )}
    </div>
  );
}
