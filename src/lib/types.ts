export type Platform = "instagram" | "tiktok";

export interface Profile {
  id: string;
  niche: string | null;
  tone_of_voice: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContentPlan {
  id: string;
  user_id: string;
  niche: string;
  tone_of_voice: string;
  created_at: string;
}

export interface Caption {
  id: string;
  plan_id: string;
  user_id: string;
  day_number: number;
  platform: Platform;
  content: string;
  scheduled_date: string;
  created_at: string;
}

export interface GeneratedCaption {
  day_number: number;
  platform: Platform;
  content: string;
}

/** Row shape for inserting into public.content_plans */
export interface ContentPlanInsert {
  user_id: string;
  niche: string;
  tone_of_voice: string;
}

/** Row shape for inserting into public.captions */
export interface CaptionInsert {
  plan_id: string;
  user_id: string;
  day_number: number;
  platform: Platform;
  content: string;
  scheduled_date: string;
}

/** Row shape for updating public.profiles */
export interface ProfileUpdate {
  niche: string;
  tone_of_voice: string;
  updated_at: string;
}
