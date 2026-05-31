import { generateCaptions, getScheduledDates } from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";
import type {
  CaptionInsert,
  ContentPlanInsert,
  ProfileUpdate,
} from "@/lib/types";

export async function createContentPlan(
  userId: string,
  niche: string,
  toneOfVoice: string
): Promise<string> {
  const supabase = await createClient();
  const generated = await generateCaptions(niche, toneOfVoice);

  const planRow: ContentPlanInsert = {
    user_id: userId,
    niche,
    tone_of_voice: toneOfVoice,
  };

  const { data: plan, error: planError } = await supabase
    .from("content_plans")
    .insert(planRow)
    .select("id")
    .single();

  if (planError || !plan) {
    throw new Error(planError?.message ?? "Failed to save content plan");
  }

  const scheduledDates = getScheduledDates(new Date(), 30);
  const captionRows: CaptionInsert[] = generated.map((cap) => {
    const dayIndex = Math.min(Math.max(cap.day_number, 1), 30) - 1;
    return {
      plan_id: plan.id,
      user_id: userId,
      day_number: cap.day_number,
      platform: cap.platform,
      content: cap.content,
      scheduled_date: scheduledDates[dayIndex],
    };
  });

  const { error: captionsError } = await supabase
    .from("captions")
    .insert(captionRows);

  if (captionsError) {
    throw new Error(captionsError.message);
  }

  const profileUpdate: ProfileUpdate = {
    niche,
    tone_of_voice: toneOfVoice,
    updated_at: new Date().toISOString(),
  };

  const { error: profileError } = await supabase
    .from("profiles")
    .update(profileUpdate)
    .eq("id", userId);

  if (profileError) {
    throw new Error(profileError.message);
  }

  return plan.id;
}
