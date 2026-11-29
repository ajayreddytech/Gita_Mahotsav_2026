import { Ticket } from "lucide-react";
import { Badge } from "@/components/ui/glass-card";

/** Compact status line at the top of the dashboard: how many shifts are confirmed. */
export function ProfileBar({ bookedCount }: { bookedCount: number }) {
  return (
    <div className="flex justify-center">
      <Badge tone={bookedCount > 0 ? "emerald" : "slate"} className="px-3 py-1.5 text-sm">
        <Ticket className="h-4 w-4" />
        {bookedCount} {bookedCount === 1 ? "shift" : "shifts"} confirmed
      </Badge>
    </div>
  );
}
