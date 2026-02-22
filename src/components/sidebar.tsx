"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  PawPrint,
  ShoppingBag,
  CalendarDays,
  Star,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "ホーム", icon: Home },
  { href: "/customers", label: "顧客一覧", icon: Users },
  { href: "/pets", label: "ペット一覧", icon: PawPrint },
  { href: "/purchases", label: "購入履歴", icon: ShoppingBag },
  { href: "/events", label: "イベント", icon: CalendarDays },
  { href: "/ambassadors", label: "アンバサダー", icon: Star },
  { href: "/settings", label: "設定", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile header bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-amber-50 border-b border-amber-200 flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow">
            🐾
          </div>
          <h1 className="text-lg font-bold text-amber-900">わんカルテ</h1>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 flex items-center justify-center rounded-xl text-amber-800 hover:bg-amber-100 transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:static z-40 w-64 min-h-screen bg-amber-50 border-r border-amber-200 flex flex-col transition-transform duration-200",
          "md:translate-x-0",
          isOpen ? "translate-x-0 top-14" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Logo - desktop only */}
        <div className="hidden md:block p-6 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow">
              🐾
            </div>
            <div>
              <h1 className="text-xl font-bold text-amber-900">わんカルテ</h1>
              <p className="text-xs text-amber-600">ペット顧客管理</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-bold transition-all",
                  isActive
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-amber-800 hover:bg-amber-100"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-amber-200">
          <p className="text-xs text-amber-500 text-center">
            スタッフ専用システム
          </p>
        </div>
      </aside>
    </>
  );
}
