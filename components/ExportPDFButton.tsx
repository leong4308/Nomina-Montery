"use client";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Download } from "lucide-react";
import { formatNumber } from "@/lib/format";

interface ReporteData {
  nombre: string;
  apellidos: string;
  puestoNombre: string;
  departamentoNombre: string;
  sucursalNombre: string;
  salarioBase: number;
  percepciones: number;
  isr: number;
  deducciones: number;
  totalNeto: number;
}

export default function ExportPDFButton({ data }: { data: ReporteData[] }) {
  const exportPDF = () => {
    const doc = new jsPDF("l", "mm", "a4"); // Formato horizontal para más columnas
    const pageWidth = doc.internal.pageSize.width;
    const granTotal = data.reduce((acc, curr) => acc + curr.totalNeto, 0);

    // --- ENCABEZADO ---
    doc.setFillColor(30, 41, 59); // Slate-800
    doc.rect(0, 0, pageWidth, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("Refaccionaria Monterrey", 15, 18);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(255, 255, 255);
    doc.text("SISTEMA INTEGRAL DE GESTIÓN DE NÓMINA - DETALLE COMPLETO", 15, 26);

    doc.setFontSize(9);
    doc.text(`EMITIDO: ${new Date().toLocaleDateString()}`, pageWidth - 15, 20, { align: "right" });

    // --- TÍTULO ---
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("REPORTE DESGLOSADO DE NÓMINA", 15, 52);

    // --- TABLA ---
    autoTable(doc, {
      startY: 60,
      head: [["Empleado", "Departamento", "Sucursal", "Puesto", "Sueldo Base", "Percepciones", "ISR (15%)", "Deducciones", "Neto a Pagar"]],
      body: data.map((r) => [
        `${r.nombre} ${r.apellidos}`,
        r.departamentoNombre,
        r.sucursalNombre,
        r.puestoNombre,
        `$${formatNumber(r.salarioBase)}`,
        `$${formatNumber(r.percepciones)}`,
        `$${formatNumber(r.isr)}`,
        `$${formatNumber(r.deducciones)}`,
        `$${formatNumber(r.totalNeto)}`,
      ]),
      foot: [[
        { content: 'NOMINA TOTAL DISPERSADA:', colSpan: 8, styles: { halign: 'right', fontStyle: 'bold' } },
        { content: `$${formatNumber(granTotal)} MXN`, styles: { halign: 'right', fontStyle: 'bold' } }
      ]],
      theme: "striped",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [30, 41, 59], halign: "center" },
      columnStyles: {
        4: { halign: "right" },
        5: { halign: "right" },
        6: { halign: "right" },
        7: { halign: "right" },
        8: { halign: "right" },
      },
      footStyles: { fillColor: [241, 245, 249], textColor: [30, 41, 59], fontSize: 9 }
    });

    // --- PIE DE PÁGINA ---
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      "Refaccionaria Monterrey S.A. de C.V. - Documento Informativo de Control Interno",
      pageWidth / 2,
      doc.internal.pageSize.height - 10,
      { align: "center" }
    );

    doc.save(`Nomina_RefaccionariaMty_${new Date().toISOString().split("T")[0]}.pdf`);
  };

  return (
    <button
      suppressHydrationWarning
      onClick={exportPDF}
      className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all font-bold flex items-center gap-2 group"
    >
      <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
      Exportar PDF
    </button>
  );
}
