import { Card } from "@/components/ui/card";
import { Server, Wrench, Calendar, AlertCircle } from "lucide-react";
import type { Product } from "@/types";

interface CompatibilityTableProps {
  product: Product;
}

const emulatorLabels: Record<string, string> = {
  rathena: "rAthena",
  hercules: "Hercules",
  both: "rAthena & Hercules",
};

export function CompatibilityTable({ product }: CompatibilityTableProps) {
  const compat = product.compatibility;

  const rows = [
    {
      icon: Server,
      label: "Emulador",
      value: emulatorLabels[product.emulator] ?? product.emulator,
    },
    compat.install_type && {
      icon: Wrench,
      label: "Tipo de Instalação",
      value: compat.install_type,
    },
    compat.hexed_date && {
      icon: Calendar,
      label: "Hexed Date",
      value: compat.hexed_date,
    },
    compat.requirements && {
      icon: AlertCircle,
      label: "Requisitos",
      value: compat.requirements,
    },
    compat.client_version && {
      icon: Calendar,
      label: "Versão do Client",
      value: compat.client_version,
    },
  ].filter(Boolean) as {
    icon: React.ElementType;
    label: string;
    value: string;
  }[];

  return (
    <Card className="p-4">
      <h3 className="mb-3 font-semibold">Compatibilidade</h3>
      <div className="space-y-2.5">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.label} className="flex items-start gap-3 text-sm">
              <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">{row.label}: </span>
                <span className="font-medium">{row.value}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
