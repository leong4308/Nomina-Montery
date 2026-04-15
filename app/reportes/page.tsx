"use client";

import { useState } from "react";
import { 
  getSalarioPromedio, 
  getReporteAntiguedad, 
  getGastoDepartamentos, 
  getGastoPuestos,
  getReporteJefe,
  getReporteSubordinados,
  getReporteGeografico,
  buscarFicha,
  getSueldosBajos,
  getEmpleadosSinSubordinados
} from "../actions/reportes";
import { FileText, Search, BarChart3, Map, Users } from "lucide-react";
import { formatNumber } from "@/lib/format";

export default function ReportesEspeciales() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const fetchReport = async (reportId: number) => {
    setLoading(true);
    setActiveTab(reportId);
    let result = null;
    try {
      switch(reportId) {
        case 1: result = await getSalarioPromedio(); break;
        case 2: result = await getReporteAntiguedad(); break;
        case 3: result = await getGastoDepartamentos(); break;
        case 4: result = await getGastoPuestos(); break;
        case 5: result = await getReporteJefe(); break;
        case 6: result = await getReporteSubordinados(); break;
        case 7: result = await getReporteGeografico(); break;
        case 8: result = query ? await buscarFicha(query) : []; break;
        case 9: result = await getSueldosBajos(); break;
        case 10: result = await getEmpleadosSinSubordinados(); break;
      }
      
      // PROBLEMA: Prisma devuelve objetos Decimal que Client Components no pueden procesar.
      // SOLUCION: Limpiar los resultados convirtiendo Decimales a números planos antes de guardarlos.
      const serializedResult = result ? JSON.parse(JSON.stringify(result, (key, value) => {
        return typeof value === 'bigint' ? value.toString() : value;
      })) : null;

      setData(serializedResult);
    } catch (e) {
      console.error(e);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 8) {
      setLoading(true);
      try {
        const result = await buscarFicha(query);
        const serializedResult = JSON.parse(JSON.stringify(result, (key, value) => {
          return typeof value === 'bigint' ? value.toString() : value;
        }));
        setData(serializedResult);
      } catch (e) {
        setData([]);
      } finally {
        setLoading(false);
      }
    }
  };

  // Filtrado local para todos los reportes
  const filteredData = data?.filter((row: any) => {
    if (!query) return true;
    return Object.values(row).some(val => 
      String(val).toLowerCase().includes(query.toLowerCase())
    );
  }) || [];

  const tabs = [
    { id: 1, name: "1. Salario Promedio" },
    { id: 2, name: "2. Antigüedad (Dpto 20)" },
    { id: 3, name: "3. Gastos Dpto > 15k" },
    { id: 4, name: "4. Gastos Cargo > 2k" },
    { id: 5, name: "5. Puestos y Jefes" },
    { id: 6, name: "6. Jefes y Equipos" },
    { id: 7, name: "7. Mapa Geográfico" },
    { id: 8, name: "8. Buscar Ficha Colaborador" },
    { id: 9, name: "9. Menor a IT_PROG" },
    { id: 10, name: "10. Sin Subordinados" },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <header className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700/50 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 flex items-center space-x-4">
          <div className="p-4 bg-indigo-500/20 rounded-2xl text-indigo-400">
            <BarChart3 size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Reportes de Diagnóstico</h1>
            <p className="text-slate-400 mt-2 text-lg">
              Sistema de consultas y analíticas avanzadas para Monterrey.
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-2 bg-slate-900/50 p-4 rounded-3xl border border-slate-800/50 h-max">
          <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest px-4 mb-4">Consultas Disponibles</h3>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setQuery(""); 
                fetchReport(tab.id);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium text-sm border ${
                activeTab === tab.id 
                  ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30 shadow-lg shadow-indigo-500/10" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-transparent"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
        
        <div className="md:col-span-3 bg-slate-900/50 p-6 rounded-3xl border border-slate-800/50 min-h-[600px] flex flex-col focus-within:border-indigo-500/50 transition-colors">
          {activeTab && (
            <div className="mb-6 flex space-x-4 items-end bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {activeTab === 8 ? "Buscar por nombre o apellido paterno" : "Filtrar resultados del reporte activo"}
                </label>
                <form onSubmit={handleSearch} className="relative flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3.5 text-slate-500" size={18} />
                    <input 
                      type="text" 
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      placeholder={activeTab === 8 ? "Ej. Juan Perez..." : "Ej. Almacén, Ventas, Juan..."}
                    />
                  </div>
                  {activeTab === 8 && (
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
                    >
                      Buscar
                    </button>
                  )}
                </form>
              </div>
            </div>
          )}

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
            </div>
          ) : data ? (
            <div className="flex-1 flex flex-col">
              <div className="mb-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">
                  {tabs.find(t => t.id === activeTab)?.name.split('. ')[1] || "Resultados"}
                </h2>
                <span className="text-slate-500 text-sm bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                  {filteredData.length} registros encontrados
                </span>
              </div>
              
              <div className="overflow-x-auto rounded-xl border border-slate-700/50 shadow-2xl">
              {filteredData.length === 0 ? (
                <div className="p-12 text-center text-slate-500 flex flex-col items-center">
                  <FileText size={48} className="mb-4 opacity-20" />
                  <p className="text-lg">No se encontraron resultados para "{query}"</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-800/80 text-slate-300 text-sm uppercase tracking-wider">
                      {Object.keys(filteredData[0]).map((key) => (
                        <th key={key} className="p-4 font-medium border-b border-slate-700/50">
                          {key.replace(/_/g, ' ')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {filteredData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                        {Object.values(row).map((val: any, vidx) => (
                          <td key={vidx} className="p-4 text-slate-300 text-sm whitespace-nowrap">
                            {val === null ? <span className="text-slate-600 italic">N/A</span> 
                             : val instanceof Date ? val.toLocaleDateString()
                             : typeof val === 'object' ? val.toString()
                             : typeof val === 'number' ? formatNumber(val)
                             : val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
              <BarChart3 size={64} className="mb-6 opacity-10" />
              <p className="text-xl font-medium">Selecciona un reporte de la izquierda</p>
              <p className="mt-2 text-sm">Los datos se cargarán aquí de forma dinámica.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
