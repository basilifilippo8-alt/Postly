import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/60 px-6 py-4">
        <p>
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            ← Back to home
          </Link>
        </p>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <AuthForm mode="login" />
      </main>
    </div>
  );
}
