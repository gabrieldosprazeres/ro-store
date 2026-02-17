import { Gamepad2 } from "lucide-react";
import { LoginButton } from "./login-button";

export const metadata = {
  title: "Entrar",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;

  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="flex flex-col items-center space-y-2 text-center">
        <div className="flex items-center gap-2 text-primary">
          <Gamepad2 className="h-8 w-8" />
          <span className="text-2xl font-bold">RO Store</span>
        </div>
        <h1 className="text-xl font-semibold tracking-tight">
          Bem-vindo à RO Store
        </h1>
        <p className="text-sm text-muted-foreground">
          A loja de mods para seu servidor de Ragnarok Online
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 shadow-md">
        <LoginButton redirectTo={redirect} />
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Ao entrar, você concorda com os{" "}
          <span className="underline">Termos de Uso</span> e{" "}
          <span className="underline">Política de Privacidade</span>.
        </p>
      </div>
    </div>
  );
}
