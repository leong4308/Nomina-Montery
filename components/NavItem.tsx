"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Props {
  href: string;
  icon: string;
  label: string;
}

export default function NavItem({ href, icon, label }: Props) {
  const pathname = usePathname();
  
  // Determinamos si el enlace está activo. 
  // '/' es un caso especial para que no coincida con todo.
  const isActive = href === '/' 
    ? pathname === '/' 
    : pathname.startsWith(href);

  return (
    <Link 
      href={href} 
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
        isActive 
          ? "bg-blue-600/15 text-blue-400 font-bold border border-blue-500/20" 
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent"
      }`}
    >
      {/* Indicador lateral brillante */}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-r-full shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
      )}
      
      <span className={`text-xl transition-all duration-300 ${isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" : "group-hover:scale-110"}`}>
        {icon}
      </span>
      <span className="relative z-10">{label}</span>
      
      {/* Efecto de luz al pasar el mouse por encima (Solo si no está activo) */}
      {!isActive && (
        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </Link>
  );
}
