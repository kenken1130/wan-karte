"use client";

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

  return (
    <aside className="w-64 min-h-screen bg-amber-50 border-r border-amber-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-amber-200">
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
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all",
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
  );
}
