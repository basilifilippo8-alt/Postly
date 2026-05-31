import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/60 px-6 py-4">
        <Link href="/" className="text-sm text-muted hover:text-foreground">
          ← Back to home
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <AuthForm mode="signup" />
      </main>
    </div>
  );
}
