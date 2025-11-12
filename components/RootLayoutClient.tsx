"use client";

import React, { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);
  const toggle = useCallback(() => setIsOpen(v => !v), []);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem('qlsv_auth');
    location.reload();
  }, []);

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      <Sidebar isOpen={isOpen} />
      <div className="flex-1 flex flex-col transition-all">
        <Topbar onToggleSidebar={toggle} onLogout={handleLogout} />
        <main className="p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}