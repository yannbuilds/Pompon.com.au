export default function HeroSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="mx-auto max-w-[800px] px-6">
        <blockquote className="mb-12">
          <p className="font-serif text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem] italic leading-[1.2] tracking-[-0.02em] text-on-background">
            &ldquo;To write is to distill the chaos of existence into a singular, quiet resonance.&rdquo;
          </p>
        </blockquote>
        <div className="flex items-center gap-4">
          <div className="w-12 h-[2px] bg-on-background/20" />
          <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary">
            A Philosophy of Observation
          </span>
        </div>
      </div>
    </section>
  );
}
