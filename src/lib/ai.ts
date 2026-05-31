import Anthropic from "@anthropic-ai/sdk";
import type { GeneratedCaption, Platform } from "./types";

const MODEL = "claude-haiku-4-5-20251001";
const PLATFORMS: Platform[] = ["instagram", "tiktok"];

function getAnthropicClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not configured");
  }
  return new Anthropic({ apiKey });
}

export async function generateCaptions(
  niche: string,
  toneOfVoice: string
): Promise<GeneratedCaption[]> {
  const prompt = `You are a social media content strategist. Generate exactly 30 unique, creative social media captions for someone in the "${niche}" niche with a "${toneOfVoice}" tone of voice.

Create 15 captions for Instagram and 15 for TikTok (30 total), spread across days 1–30. Assign each caption a day_number from 1 to 30. Alternate platforms across days where possible — roughly one caption per day, mixing Instagram and TikTok.

Guidelines:
- Instagram captions: longer (up to 300 chars), include emoji and 3–5 relevant hashtags at the end.
- TikTok captions: shorter and punchier (under 150 chars), trend-aware, minimal hashtags (1–2 max).
- Every caption must feel fresh and distinct — no repetitive phrasing or templates.
- Match the "${toneOfVoice}" tone consistently throughout.

Return ONLY valid JSON with a "captions" key containing an array of exactly 30 objects:
{"captions": [{"day_number": 1, "platform": "instagram", "content": "..."}, ...]}

Each object must have:
- day_number: integer 1–30
- platform: either "instagram" or "tiktok"
- content: the caption text`;

  const client = getAnthropicClient();

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });

  const raw = message.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  if (!raw.trim()) {
    throw new Error("No response from Claude");
  }

  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Claude response did not contain valid JSON");
  }

  const parsed = JSON.parse(jsonMatch[0]) as
    | GeneratedCaption[]
    | { captions?: GeneratedCaption[] };

  const captions = Array.isArray(parsed)
    ? parsed
    : (parsed.captions ?? []);

  if (!Array.isArray(captions) || captions.length === 0) {
    throw new Error("Invalid caption response format from Claude");
  }

  return normalizeCaptions(captions);
}

function normalizeCaptions(captions: GeneratedCaption[]): GeneratedCaption[] {
  const seen = new Set<string>();
  const valid: GeneratedCaption[] = [];

  for (const cap of captions) {
    const platform = PLATFORMS.includes(cap.platform as Platform)
      ? (cap.platform as Platform)
      : "instagram";
    const day = Math.min(30, Math.max(1, Math.round(cap.day_number)));
    const key = `${day}-${platform}`;

    if (seen.has(key) || !cap.content?.trim()) continue;
    seen.add(key);

    valid.push({
      day_number: day,
      platform,
      content: cap.content.trim(),
    });
  }

  if (valid.length < 15) {
    throw new Error("Claude returned too few valid captions");
  }

  return valid.slice(0, 30);
}

export function getScheduledDates(startDate: Date, count: number): string[] {
  const dates: string[] = [];
  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);

  for (let i = 0; i < count; i++) {
    dates.push(current.toISOString().split("T")[0]);
    current.setDate(current.getDate() + 1);
  }

  return dates;
}
