type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionTitleProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "text-left";

  return (
    <div className={`flex w-full flex-col gap-2 ${alignment}`}>
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-base text-zinc-600 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
