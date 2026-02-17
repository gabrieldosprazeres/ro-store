import { Gamepad2 } from "lucide-react";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background">
      <div className="flex h-14 items-center gap-2 text-primary">
        <Gamepad2 className="h-5 w-5" />
        <span className="font-bold">RO Store</span>
      </div>
      <main className="w-full max-w-lg flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
