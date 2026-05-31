"use server";

import { redirect } from "next/navigation";
import { createContentPlan } from "@/lib/create-content-plan";
import { createClient } from "@/lib/supabase/server";

export type OnboardingState = {
  error?: string;
};

export async function submitOnboarding(
  _prevState: OnboardingState | null,
  formData: FormData
): Promise<OnboardingState | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const niche = String(formData.get("niche") ?? "").trim();
  const toneOfVoice = String(formData.get("toneOfVoice") ?? "").trim();

  if (!niche || !toneOfVoice) {
    return { error: "Niche and tone of voice are required" };
  }

  try {
    await createContentPlan(user.id, niche, toneOfVoice);
  } catch (err) {
    console.error("Onboarding error:", err);
    return {
      error: err instanceof Error ? err.message : "Failed to generate content",
    };
  }

  redirect("/dashboard");
}
