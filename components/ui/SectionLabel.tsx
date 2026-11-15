export function SectionLabel({
  children,
  tone = "blue",
  center = false,
}: {
  children: React.ReactNode;
  tone?: "blue" | "teal" | "amber" | "violet";
  center?: boolean;
}) {
  const dot = {
    blue: "bg-blue",
    teal: "bg-teal",
    amber: "bg-amber",
    violet: "bg-violet",
  }[tone];
  return (
    <p
      className={`flex items-center gap-2.5 text-[14px] text-muted ${
        center ? "justify-center" : ""
      }`}
    >
      <span className={`h-[6px] w-[6px] rounded-full ${dot}`} />
      {children}
    </p>
  );
}
