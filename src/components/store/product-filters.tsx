"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "./search-bar";
import { Server, Code, ScrollText, Palette } from "lucide-react";
import type { EmulatorType, ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

const emulatorOptions: {
  value: EmulatorType;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "rathena", label: "rAthena", icon: Server },
  { value: "hercules", label: "Hercules", icon: Server },
];

const categoryOptions: {
  value: ProductCategory;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "script_npc", label: "Script NPC", icon: ScrollText },
  { value: "plugin_cpp", label: "Plugin C++", icon: Code },
  { value: "visual_mod", label: "Visual Mod", icon: Palette },
];

interface ProductFiltersProps {
  currentEmulator?: EmulatorType;
  currentCategory?: ProductCategory;
  currentSearch?: string;
}

export function ProductFilters({
  currentEmulator,
  currentCategory,
  currentSearch,
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function toggleFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/products?${params.toString()}`);
  }

  return (
    <div className="space-y-4">
      <SearchBar key={currentSearch ?? ""} defaultValue={currentSearch} />

      <div className="flex flex-wrap gap-2">
        {emulatorOptions.map((opt) => {
          const Icon = opt.icon;
          const isActive = currentEmulator === opt.value;
          return (
            <Badge
              key={opt.value}
              variant={isActive ? "default" : "secondary"}
              className={cn(
                "cursor-pointer gap-1 transition-colors",
                !isActive && "hover:bg-muted"
              )}
              onClick={() => toggleFilter("emulator", opt.value)}
            >
              <Icon className="h-3 w-3" />
              {opt.label}
            </Badge>
          );
        })}

        <div className="h-6 w-px bg-border" />

        {categoryOptions.map((opt) => {
          const Icon = opt.icon;
          const isActive = currentCategory === opt.value;
          return (
            <Badge
              key={opt.value}
              variant={isActive ? "default" : "secondary"}
              className={cn(
                "cursor-pointer gap-1 transition-colors",
                !isActive && "hover:bg-muted"
              )}
              onClick={() => toggleFilter("category", opt.value)}
            >
              <Icon className="h-3 w-3" />
              {opt.label}
            </Badge>
          );
        })}
      </div>
    </div>
  );
}
