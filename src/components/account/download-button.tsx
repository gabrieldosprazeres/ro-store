"use client";

import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateDownloadUrl } from "@/lib/actions/download";
import { DISCORD_INVITE_URL, MAX_DOWNLOADS } from "@/lib/constants";
import { toast } from "sonner";

interface DownloadButtonProps {
  orderId: string;
  currentDownloads: number;
  maxDownloads?: number;
}

export function DownloadButton({
  orderId,
  currentDownloads,
  maxDownloads = MAX_DOWNLOADS,
}: DownloadButtonProps) {
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState(maxDownloads - currentDownloads);
  const limitReached = remaining <= 0;

  async function handleDownload() {
    setLoading(true);
    try {
      const result = await generateDownloadUrl(orderId);

      if ("error" in result) {
        toast.error(result.error);
        return;
      }

      setRemaining(result.data.remaining);
      window.open(result.data.url, "_blank");
      toast.success("Download iniciado!");
    } catch {
      toast.error("Erro ao gerar download. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (limitReached) {
    return (
      <div className="space-y-2">
        <Button disabled className="w-full">
          <Download className="mr-2 size-4" />
          Limite de downloads atingido
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Precisa de ajuda?{" "}
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:underline"
          >
            Fale conosco no Discord
            <ExternalLink className="size-3" />
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <Button
        onClick={handleDownload}
        disabled={loading}
        className="w-full"
      >
        <Download className="mr-2 size-4" />
        {loading ? "Gerando link..." : "Baixar arquivo"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        {remaining} {remaining === 1 ? "download restante" : "downloads restantes"}
      </p>
    </div>
  );
}
