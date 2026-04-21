import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
  meta?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  meta,
}: Props) {
  return (
    <section className="relative h-[72svh] min-h-[480px] w-full overflow-hidden flex items-end">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-zerno-bg/40 to-zerno-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>

      <Container className="relative pb-16 md:pb-20 pt-28">
        <p className="text-zerno-gold text-xs md:text-sm tracking-[0.3em] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-5 font-display text-5xl md:text-7xl lg:text-[88px] leading-[0.98] whitespace-pre-line max-w-4xl text-balance">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 font-accent text-xl md:text-2xl text-zerno-text-muted max-w-2xl leading-relaxed">
            {lead}
          </p>
        )}
        {meta && <div className="mt-10">{meta}</div>}
      </Container>
    </section>
  );
}
