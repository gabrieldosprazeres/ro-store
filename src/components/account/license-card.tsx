import Link from "next/link";
import { Key } from "lucide-react";
import type { OrderWithDetails } from "@/types";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CopyButton } from "@/components/shared/copy-button";
import { DownloadButton } from "@/components/account/download-button";
import { IpBindingForm } from "@/components/account/ip-binding-form";

interface LicenseCardProps {
  order: OrderWithDetails;
}

export function LicenseCard({ order }: LicenseCardProps) {
  const license = order.licenses;
  const downloadCount = order.downloads?.[0]?.count ?? 0;

  return (
    <Card className="flex flex-col gap-4 p-5">
      <div>
        <Link
          href={`/products/${order.products.slug}`}
          className="font-medium hover:underline"
        >
          {order.product_title}
        </Link>
      </div>

      {license && (
        <>
          <div className="flex items-center gap-2">
            <Key className="size-4 text-muted-foreground" />
            <code className="flex-1 truncate rounded bg-muted px-2 py-1 text-sm">
              {license.license_key}
            </code>
            <CopyButton text={license.license_key} />
          </div>

          <Separator />

          <IpBindingForm
            licenseId={license.id}
            currentIp={license.bound_ip}
            ipChangedAt={license.ip_changed_at}
          />
        </>
      )}

      <Separator />

      <DownloadButton orderId={order.id} currentDownloads={downloadCount} />
    </Card>
  );
}
