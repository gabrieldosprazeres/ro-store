"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bindIpSchema, type BindIpFormData } from "@/lib/validators/account";
import { updateBoundIp } from "@/lib/actions/license";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Globe, Clock } from "lucide-react";
import { COOLDOWN_DAYS } from "@/lib/constants";

interface IpBindingFormProps {
  licenseId: string;
  currentIp: string | null;
  ipChangedAt: string | null;
}

function isInCooldown(ipChangedAt: string | null): Date | null {
  if (!ipChangedAt) return null;
  const cooldownEnd = new Date(ipChangedAt);
  cooldownEnd.setDate(cooldownEnd.getDate() + COOLDOWN_DAYS);
  return new Date() < cooldownEnd ? cooldownEnd : null;
}

export function IpBindingForm({
  licenseId,
  currentIp,
  ipChangedAt,
}: IpBindingFormProps) {
  const [boundIp, setBoundIp] = useState(currentIp);
  const [changedAt, setChangedAt] = useState(ipChangedAt);
  const cooldownEnd = isInCooldown(changedAt);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BindIpFormData>({
    resolver: zodResolver(bindIpSchema),
    defaultValues: { licenseId, ip: "" },
  });

  async function onSubmit(data: BindIpFormData) {
    const result = await updateBoundIp(data);

    if ("error" in result) {
      toast.error(result.error);
      return;
    }

    setBoundIp(result.data.bound_ip);
    setChangedAt(result.data.ip_changed_at);
    reset({ licenseId, ip: "" });
    toast.success("IP vinculado com sucesso!");
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <Globe className="size-4 text-muted-foreground" />
        <span className="font-medium">IP vinculado:</span>
        <span className="text-muted-foreground">
          {boundIp ?? "Nenhum"}
        </span>
      </div>

      {cooldownEnd ? (
        <div className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
          <Clock className="size-4" />
          <span>
            Próxima alteração disponível em {formatDate(cooldownEnd)}
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
          <input type="hidden" {...register("licenseId")} />
          <div className="flex-1 space-y-1">
            <Label htmlFor={`ip-${licenseId}`} className="sr-only">
              Endereço IPv4
            </Label>
            <Input
              id={`ip-${licenseId}`}
              placeholder="Ex: 192.168.1.100"
              {...register("ip")}
              aria-invalid={!!errors.ip}
            />
            {errors.ip && (
              <p className="text-xs text-destructive">{errors.ip.message}</p>
            )}
          </div>
          <Button type="submit" disabled={isSubmitting} size="sm">
            {isSubmitting ? "Vinculando..." : "Vincular"}
          </Button>
        </form>
      )}
    </div>
  );
}
