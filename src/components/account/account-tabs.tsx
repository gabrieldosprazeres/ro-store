"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/account/orders", label: "Meus Pedidos", icon: Package },
  { href: "/account/downloads", label: "Meus Downloads", icon: Download },
] as const;

export function AccountTabs() {
  const pathname = usePathname();

  return (
    <nav className="mb-6 inline-flex h-9 items-center gap-1 rounded-lg bg-muted p-[3px] text-muted-foreground">
      {tabs.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1 text-sm font-medium transition-all",
              isActive
                ? "bg-background text-foreground shadow-sm"
                : "text-foreground/60 hover:text-foreground"
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
