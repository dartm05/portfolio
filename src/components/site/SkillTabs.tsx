"use client";

import { useState } from "react";
import { Braces, Brain, Server } from "lucide-react";

const ICONS = [Server, Brain, Braces];

type Skill = { id: string; label: string; description: string };

export function SkillTabs({
  skills,
  pickLabel,
  groupLabel,
}: {
  skills: Skill[];
  pickLabel: string;
  groupLabel: string;
}) {
  const [active, setActive] = useState(skills[0]?.id);
  if (skills.length === 0) return null;
  const current = skills.find((s) => s.id === active) ?? skills[0];

  return (
    <div className="flex flex-col gap-gutter-sm">
      <span className="font-label text-label-md text-on-surface">{pickLabel}</span>
      <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label={groupLabel}>
        {skills.map((skill, i) => {
          const Icon = ICONS[i % ICONS.length];
          const on = skill.id === current.id;
          return (
            <button
              key={skill.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(skill.id)}
              className={`inline-flex items-center gap-gutter-xs rounded-sm border px-gutter-md py-gutter-sm font-label text-label-md transition-transform duration-200 hover:-translate-y-0.5 ${
                on
                  ? "border-primary bg-primary text-on-primary"
                  : "border-outline bg-surface-card text-on-surface hover:border-secondary"
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{skill.label}</span>
            </button>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="mt-gutter-xs text-pretty rounded-sm border border-outline bg-surface-card p-gutter-md font-body text-body-md text-on-surface-variant"
      >
        {current.description}
      </p>
    </div>
  );
}
