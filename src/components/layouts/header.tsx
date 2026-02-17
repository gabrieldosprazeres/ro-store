"use client";

import Link from "next/link";
import { Gamepad2, Menu, LogOut, Package, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { signOut } from "@/lib/actions/auth";

export function Header() {
  const { user, profile, isLoading } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/products" className="flex items-center gap-2 text-primary">
          <Gamepad2 className="h-6 w-6" />
          <span className="text-lg font-bold">RO Store</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 md:flex">
          <Link
            href="/products"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Produtos
          </Link>
          {!isLoading && user ? (
            <UserMenu profile={profile} />
          ) : !isLoading ? (
            <Button asChild size="sm">
              <Link href="/login">Entrar</Link>
            </Button>
          ) : null}
        </nav>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 md:hidden">
          {!isLoading && user ? (
            <UserMenu profile={profile} />
          ) : !isLoading ? (
            <Button asChild size="sm">
              <Link href="/login">Entrar</Link>
            </Button>
          ) : null}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function UserMenu({ profile }: { profile: { avatar_url?: string | null; discord_username?: string | null; email?: string } | null }) {
  const initials = profile?.discord_username?.slice(0, 2).toUpperCase() || "??";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={profile?.avatar_url || undefined} alt="Avatar" />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align="end">
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium">{profile?.discord_username || "Usuário"}</p>
          <p className="text-xs text-muted-foreground">{profile?.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/account/orders" className="cursor-pointer">
            <Package className="mr-2 h-4 w-4" />
            Meus Pedidos
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/downloads" className="cursor-pointer">
            <Download className="mr-2 h-4 w-4" />
            Meus Downloads
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer text-destructive focus:text-destructive"
          onClick={() => signOut()}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-64">
        <nav className="mt-6 flex flex-col gap-3">
          <Link
            href="/products"
            className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
          >
            Produtos
          </Link>
          <Link
            href="/account/orders"
            className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
          >
            Meus Pedidos
          </Link>
          <Link
            href="/account/downloads"
            className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
          >
            Meus Downloads
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
