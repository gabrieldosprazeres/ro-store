import { Badge } from "@/components/ui/badge";
import { Code, Palette, ScrollText, Server } from "lucide-react";
import type { EmulatorType, ProductCategory } from "@/types";

const emulatorConfig: Record<
  EmulatorType,
  { label: string; icon: React.ElementType }
> = {
  rathena: { label: "rAthena", icon: Server },
  hercules: { label: "Hercules", icon: Server },
  both: { label: "Ambos", icon: Server },
};

const categoryConfig: Record<
  ProductCategory,
  { label: string; icon: React.ElementType }
> = {
  script_npc: { label: "Script NPC", icon: ScrollText },
  plugin_cpp: { label: "Plugin C++", icon: Code },
  visual_mod: { label: "Visual Mod", icon: Palette },
};

interface EmulatorBadgeProps {
  emulator: EmulatorType;
}

export function EmulatorBadge({ emulator }: EmulatorBadgeProps) {
  const config = emulatorConfig[emulator];
  const Icon = config.icon;
  return (
    <Badge variant="secondary" className="gap-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

interface CategoryBadgeProps {
  category: ProductCategory;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  return (
    <Badge variant="outline" className="gap-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
