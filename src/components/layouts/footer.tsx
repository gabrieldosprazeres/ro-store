import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Gamepad2 className="h-4 w-4" />
          <span className="text-sm">
            RO Store &copy; {new Date().getFullYear()}
          </span>
        </div>
        <nav className="flex gap-4">
          <Link
            href="/products"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Produtos
          </Link>
        </nav>
      </div>
    </footer>
  );
}
