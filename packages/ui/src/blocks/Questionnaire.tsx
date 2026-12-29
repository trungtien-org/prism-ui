"use client";
/**
 * @registry
 * name="questionnaire"
 * type="block"
 * title="Questionnaire"
 * description="Multi-step optical onboarding and calibration wizard with step indicator, selectable glass cards, progress bar, and completion summary."
 */
import * as React from "react";
import { ArrowRightIcon, CheckIcon, ChevronLeftIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Progress } from "../components/Progress";

export interface QuestionnaireStep {
  id: string;
  question: string;
  options: readonly { value: string; label: string; hint: string }[];
}

export interface QuestionnaireProps {
  steps?: readonly QuestionnaireStep[];
  onComplete?: (answers: Record<string, string>) => void;
  className?: string;
}

const DEFAULT_STEPS: readonly QuestionnaireStep[] = [
  {
    id: "material",
    question: "Choose your primary product surface material",
    options: [
      { value: "liquid-glass", label: "Liquid Glass", hint: "Refractive spatial depth & specular rim" },
      { value: "ceramic", label: "Japanese Ceramic", hint: "Warm matte glazed architectural feel" },
      { value: "obsidian", label: "Smoked Obsidian", hint: "Precision hairline dark workstation" },
    ],
  },
  {
    id: "distribution",
    question: "How will your team consume Prism UI?",
    options: [
      { value: "registry", label: "shadcn Registry JSON", hint: "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json" },
      { value: "scoped", label: "Scoped Package (GitHub/Tarball)", hint: "@trungtien-org/prism-ui & @trungtien-org/prism-ui-cli" },
      { value: "mcp", label: "AI Agent via MCP Server", hint: "Zero-dependency stdio MCP tools & 10 modular skills" },
    ],
  },
  {
    id: "acoustics",
    question: "Enable subtle ceramic & glass UI acoustics?",
    options: [
      { value: "opt-in", label: "User Opt-in Toggle", hint: "Muted by default, toggleable in topbar" },
      { value: "off", label: "Silent Mode Only", hint: "Pure visual specular feedback" },
    ],
  },
];

export function Questionnaire({
  steps = DEFAULT_STEPS,
  onComplete,
  className,
}: QuestionnaireProps) {
  const { playSound } = usePrism();
  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [done, setDone] = React.useState(false);

  const current = steps[idx];
  const pct = done ? 100 : Math.round(((idx + 1) / Math.max(1, steps.length)) * 100);

  const choose = (val: string) => {
    playSound("tap");
    setAnswers((prev) => ({ ...prev, [current.id]: val }));
  };

  const next = () => {
    if (idx < steps.length - 1) {
      playSound("soft");
      setIdx((i) => i + 1);
    } else {
      playSound("confirm");
      setDone(true);
      onComplete?.(answers);
    }
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Badge variant="accent">
          {done ? "Calibrated" : `Step ${idx + 1} / ${steps.length}`}
        </Badge>
        <span className="prism-mono text-xs text-[var(--prism-muted)]">{pct}%</span>
      </div>

      <Progress value={pct} />

      {done ? (
        <div className="prism-inset flex flex-col gap-3 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--prism-success)]">
            <CheckIcon size={16} />
            <span>Optical Profile Ready</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(answers).map(([k, v]) => (
              <Badge key={k} variant="glass">
                {k}: {v}
              </Badge>
            ))}
          </div>
          <Button
            size="xs"
            variant="glass"
            className="w-fit"
            onClick={() => {
              setDone(false);
              setIdx(0);
            }}
          >
            Restart Wizard
          </Button>
        </div>
      ) : (
        <>
          <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
            {current.question}
          </h3>
          <div className="flex flex-col gap-2">
            {current.options.map((opt) => {
              const selected = answers[current.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => choose(opt.value)}
                  className={cn(
                    "prism-inset prism-focus-ring flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-3 text-left transition-colors",
                    selected
                      ? "border-[var(--prism-accent)] bg-[var(--prism-accent-soft)]"
                      : "hover:border-[var(--prism-border-strong)]",
                  )}
                >
                  <div>
                    <p className="text-xs font-semibold text-[var(--prism-fg)]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--prism-muted)]">
                      {opt.hint}
                    </p>
                  </div>
                  {selected ? (
                    <CheckIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button
              size="sm"
              variant="ghost"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeftIcon size={14} />
              <span>Back</span>
            </Button>
            <Button
              size="sm"
              variant="primary"
              disabled={!answers[current.id]}
              onClick={next}
            >
              <span>{idx === steps.length - 1 ? "Finish" : "Continue"}</span>
              <ArrowRightIcon size={14} />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
