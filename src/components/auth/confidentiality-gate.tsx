"use client";

import { useState, type FormEvent } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { WHATSAPP_GROUP_URL } from "@/lib/venue";

/**
 * Shown once, after a volunteer signs in for the first time. The volunteer
 * must tick the box before the dashboard opens. Acceptance is saved on their
 * profile, so they are not asked again.
 */
export function ConfidentialityGate() {
  const [agreed, setAgreed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) return;
    setSaving(true);
    setError(null);

    const supabase = createClient();
    const { error: rpcError } = await supabase.rpc("accept_confidentiality");
    if (rpcError) {
      setSaving(false);
      setError("We could not save your agreement. Please try again.");
      return;
    }
    // Reload so the server renders the dashboard with the new profile.
    window.location.reload();
  }

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-xl items-center px-4 py-10">
      <GlassCard className="w-full p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-amber-300" aria-hidden />
          <h1 className="text-xl font-bold sm:text-2xl">Volunteer Confidentiality Agreement</h1>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-slate-200">
          <p>
            Gita Mahotsav 2026 is a <strong>private, closed event</strong> hosted by some of the
            distinguished delegates at the temple. We are personally inviting only the best crew, and volunteers are
            kindly asked to keep its details <strong>highly confidential</strong>.
          </p>
          <p>
            By continuing, you agree not to share or discuss the event details, schedules, venue
            arrangements, or other volunteers&apos; information with anyone outside the volunteer team.
          </p>
          <p>
            Please also join the volunteer WhatsApp group:{" "}
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-300 underline underline-offset-2"
            >
              Join the WhatsApp group
            </a>
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-5">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-300/30 bg-black/20 p-4 text-sm">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-amber-400"
              required
            />
            <span>
              I understand this is a private, closed event, and I agree to keep its details highly
              confidential and not discuss them with anybody else.
            </span>
          </label>

          {error && (
            <p role="alert" className="text-sm text-rose-300">
              {error}
            </p>
          )}

          <Button type="submit" disabled={!agreed || saving} className="w-full">
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Saving...
              </>
            ) : (
              "Continue to the dashboard"
            )}
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
