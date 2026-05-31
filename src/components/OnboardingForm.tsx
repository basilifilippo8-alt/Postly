"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { OnboardingState } from "@/app/onboarding/actions";

type SubmitOnboardingAction = (
  prevState: OnboardingState | null,
  formData: FormData
) => Promise<OnboardingState | null>;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
    >
      {pending ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Generating 30 captions…
        </>
      ) : (
        "Generate content calendar"
      )}
    </button>
  );
}

export function OnboardingForm({
  submitAction,
}: {
  submitAction: SubmitOnboardingAction;
}) {
  const [state, formAction] = useActionState(submitAction, null);

  return (
    <div className="animate-fade-in mx-auto w-full max-w-lg">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
          Step 1
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Tell us about your brand
        </h1>
        <p className="mt-3 text-muted">
          We&apos;ll generate 30 days of Instagram and TikTok captions tailored
          to you.
        </p>
      </div>

      <form
        action={formAction}
        className="space-y-6 rounded-2xl border border-border bg-surface p-8"
      >
        <div>
          <label htmlFor="niche" className="mb-1.5 block text-sm text-muted">
            Your niche
          </label>
          <input
            id="niche"
            name="niche"
            type="text"
            required
            className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            placeholder="e.g. personal trainer, vegan chef, SaaS founder"
          />
        </div>

        <div>
          <label htmlFor="toneOfVoice" className="mb-1.5 block text-sm text-muted">
            Tone of voice
          </label>
          <input
            id="toneOfVoice"
            name="toneOfVoice"
            type="text"
            required
            className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            placeholder="e.g. fun and motivating, professional, witty"
          />
        </div>

        {state?.error && (
          <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
            {state.error}
          </p>
        )}

        <SubmitButton />
      </form>
    </div>
  );
}
