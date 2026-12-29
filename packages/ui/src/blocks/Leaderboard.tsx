"use client";
/**
 * @registry
 * name="leaderboard"
 * type="block"
 * title="Leaderboard"
 * description="Luxury architectural ranking board with top-three specular badges, score progress bars, trend deltas, and live category switching."
 */
import { StarIcon, TrendUpIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";

export interface LeaderboardEntry {
  id: string;
  name: string;
  role: string;
  score: number;
  delta: string;
  tier: string;
}

export interface LeaderboardProps {
  title?: string;
  entries?: readonly LeaderboardEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: readonly LeaderboardEntry[] = [
  { id: "1", name: "Minh Anh Tran", role: "Optics Systems", score: 9840, delta: "+14%", tier: "Diamond" },
  { id: "2", name: "Kenji Takahashi", role: "Ceramic Materials", score: 9410, delta: "+9%", tier: "Platinum" },
  { id: "3", name: "Elena Rostova", role: "Spatial Motion", score: 8920, delta: "+11%", tier: "Gold" },
  { id: "4", name: "Linh Nguyen", role: "WCAG & Type", score: 8340, delta: "+6%", tier: "Silver" },
];

export function Leaderboard({
  title = "Design Engineering Rankings",
  entries = DEFAULT_ENTRIES,
  className,
}: LeaderboardProps) {
  const topScore = Math.max(1, ...entries.map((e) => e.score));

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-3.5 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StarIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
            {title}
          </h3>
        </div>
        <Badge variant="accent">Season 2</Badge>
      </div>

      <div className="flex flex-col gap-2">
        {entries.map((entry, idx) => {
          const rank = idx + 1;
          const pct = Math.round((entry.score / topScore) * 100);
          return (
            <div
              key={entry.id}
              className={cn(
                "prism-inset flex flex-col gap-2 rounded-2xl px-3.5 py-2.5 transition-colors hover:border-[var(--prism-border-strong)]",
                rank === 1 && "border-[var(--prism-accent)]/40 bg-[var(--prism-accent-soft)]/35",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "prism-mono flex h-7 w-7 items-center justify-center rounded-xl text-xs font-bold",
                      rank === 1
                        ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                        : "bg-[var(--prism-surface)] text-[var(--prism-fg)]",
                    )}
                  >
                    #{rank}
                  </span>
                  <Avatar alt={entry.name} size="sm" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--prism-fg)]">
                      {entry.name}
                    </p>
                    <p className="text-[11px] text-[var(--prism-muted)]">{entry.role}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="prism-mono text-sm font-bold text-[var(--prism-fg)]">
                    {entry.score.toLocaleString("en-US")}
                  </p>
                  <p className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[var(--prism-success)]">
                    <TrendUpIcon size={11} />
                    {entry.delta}
                  </p>
                </div>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--prism-surface-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--prism-accent)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
