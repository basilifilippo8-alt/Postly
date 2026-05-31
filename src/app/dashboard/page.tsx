import Link from "next/link";
import { redirect } from "next/navigation";
import { ContentCalendar } from "@/components/ContentCalendar";
import { DashboardNavbar } from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: plan } = await supabase
    .from("content_plans")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!plan) {
    redirect("/onboarding");
  }

  const { data: captions } = await supabase
    .from("captions")
    .select("*")
    .eq("plan_id", plan.id)
    .order("day_number", { ascending: true });

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardNavbar email={user.email ?? ""} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <ContentCalendar
          captions={captions ?? []}
          niche={plan.niche}
          toneOfVoice={plan.tone_of_voice}
        />

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-muted">
            Want a fresh batch of captions?{" "}
            <Link href="/onboarding" className="text-accent hover:underline">
              Generate a new calendar
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
