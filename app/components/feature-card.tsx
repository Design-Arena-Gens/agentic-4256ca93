import { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  highlight?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  highlight,
}: FeatureCardProps) {
  return (
    <article className="group relative flex h-full flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-[0_30px_80px_rgba(16,185,129,0.18)]">
      <div className="flex items-center gap-3 text-emerald-500">
        <span className="grid h-12 w-12 place-content-center rounded-full bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white">
          {icon}
        </span>
        {highlight ? (
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
            {highlight}
          </span>
        ) : null}
      </div>
      <h3 className="text-xl font-semibold text-zinc-900">{title}</h3>
      <p className="text-base text-zinc-600">{description}</p>
    </article>
  );
}
