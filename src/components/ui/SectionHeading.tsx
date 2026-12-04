interface SectionHeadingProps {
  number: string;
  title: string;
}

export default function SectionHeading({
  number,
  title,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm text-accent">
        {number} /
      </span>

      <h2 className="text-3xl font-semibold tracking-tight">
        {title}
      </h2>
    </div>
  );
}