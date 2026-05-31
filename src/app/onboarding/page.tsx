import { redirect } from "next/navigation";
import { DashboardNavbar } from "@/components/Navbar";
import { OnboardingForm } from "@/components/OnboardingForm";
import { createClient } from "@/lib/supabase/server";
import { submitOnboarding } from "./actions";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardNavbar email={user.email ?? ""} />
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <OnboardingForm submitAction={submitOnboarding} />
      </main>
    </div>
  );
}
