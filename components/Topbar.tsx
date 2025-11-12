"use client";
import React from "react";

export const Topbar: React.FC<{ onToggleSidebar: () => void; onLogout?: () => void }> = ({ onToggleSidebar, onLogout }) => {
  return (
    <header className="h-14 bg-white shadow-sm flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <button className="text-green-600 font-semibold" onClick={onToggleSidebar}>☰</button>
        <div className="text-lg font-semibold text-green-700">Student Admin</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600 hidden sm:block">Admin</div>
        <button className="px-3 py-1 rounded hover:bg-gray-100" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
};
