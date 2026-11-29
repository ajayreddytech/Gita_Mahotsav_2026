import { Ticket } from "lucide-react";
import { Badge } from "@/components/ui/glass-card";
import type { Profile } from "@/lib/types";

/** Centred header shown above every dashboard tab: greeting, welcome and confirmed shifts. */
export function ProfileBar({ profile, bookedCount }: { profile: Profile; bookedCount: number }) {
  const fullName = profile.full_name.trim() || "Volunteer";
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-sm font-semibold text-amber-200">Hare Krishna, {fullName} 🙏</p>
      <h1 className="text-xl font-bold sm:text-2xl">
        <span className="text-shimmer">Welcome to Gita Mahotsav Volunteer Dashboard</span>
      </h1>
      <Badge tone={bookedCount > 0 ? "emerald" : "slate"} className="px-3 py-1.5 text-sm">
        <Ticket className="h-4 w-4" />
        {bookedCount} {bookedCount === 1 ? "shift" : "shifts"} confirmed
      </Badge>
    </div>
  );
}
