import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  titleClassName,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-zerno-gold text-xs md:text-sm tracking-[0.3em] uppercase mb-4">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance whitespace-pre-line",
          titleClassName
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className="font-accent text-lg md:text-xl text-zerno-text-muted mt-6 leading-relaxed">
          {lead}
        </p>
      )}
    </div>
  );
}
