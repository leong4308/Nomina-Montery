"use client";

import { useEffect, useState } from "react";

export default function ClientIcon({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Retornamos un espacio vacío del mismo tamaño aproximado para evitar saltos visuales bruscos
    return <div className="inline-block w-[1em] h-[1em]" />;
  }

  return <>{children}</>;
}
