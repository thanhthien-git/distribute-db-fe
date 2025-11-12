"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, BookOpen, ClipboardList, UserCircle2Icon } from "lucide-react";

export const Sidebar: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
  const path = usePathname() || "/students";
  const menu = [
    { label: "Sinh viên", href: "/students", icon: <Users className="w-4 h-4" /> },
    { label: "Lớp", href: "/classes", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Đăng ký", href: "/registrations", icon: <ClipboardList className="w-4 h-4" /> },
  ];

  return (
    <aside className={`h-screen ${isOpen ? 'w-64' : 'w-16'} transition-all duration-200 bg-green-700 text-white sticky top-0 flex flex-col`}>
      <div className="px-4 py-4 text-lg font-bold border-b border-green-600">
        {isOpen ? "Admin" : <UserCircle2Icon/>}
      </div>
      <nav className="flex-1 p-2">
        {menu.map((m) => (
          <Link key={m.href} href={m.href} className={`flex items-center gap-3 p-3 rounded-md hover:bg-green-600 transition ${path === m.href ? 'bg-green-800' : ''}`}>
            <div className="w-5 h-5">{m.icon}</div>
            {isOpen && <span>{m.label}</span>}
          </Link>
        ))}
      </nav>
      <div className="p-3 text-sm border-t border-green-600">
        {isOpen ? "© QLSV" : "©"}
      </div>
    </aside>
  );
};
