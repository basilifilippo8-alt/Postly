import { NextResponse } from "next/server";
import { createContentPlan } from "@/lib/create-content-plan";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const niche = body.niche?.trim();
    const toneOfVoice = body.toneOfVoice?.trim();

    if (!niche || !toneOfVoice) {
      return NextResponse.json(
        { error: "Niche and tone of voice are required" },
        { status: 400 }
      );
    }

    const planId = await createContentPlan(user.id, niche, toneOfVoice);
    return NextResponse.json({ success: true, planId });
  } catch (err) {
    console.error("Generate error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Generation failed" },
      { status: 500 }
    );
  }
}
