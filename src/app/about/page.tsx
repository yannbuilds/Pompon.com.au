import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Yann Pompon — writer, observer, and curator of quiet ideas.',
};

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[800px] px-6">
        <h1 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-16">
          About
        </h1>

        <div className="mb-20">
          <p className="font-serif text-[1.75rem] sm:text-[2.25rem] italic leading-[1.3] tracking-[-0.02em] text-on-background max-w-[20ch]">
            To observe is to participate in the world without disturbing it.
          </p>
        </div>

        <div className="space-y-8 max-w-[55ch]">
          <p className="font-serif text-base leading-[1.75] text-primary">
            I am a writer and observer based in Melbourne, Australia. My work sits at the intersection of craft, curation, and the quiet discipline of paying attention to what most people overlook.
          </p>
          <p className="font-serif text-base leading-[1.75] text-primary">
            I believe that the most interesting ideas emerge not from seeking novelty, but from looking more carefully at what is already in front of us. The familiar, examined with sufficient patience, becomes extraordinary.
          </p>
          <p className="font-serif text-base leading-[1.75] text-primary">
            My essays explore the textures of everyday experience — the architecture of silence, the weight of physical books, the geography of displacement. I write slowly and deliberately, because I believe the pace of writing should mirror the pace of thought.
          </p>
          <p className="font-serif text-base leading-[1.75] text-primary">
            When I am not writing, I am reading, walking, or sitting in used bookshops pretending to browse while actually just enjoying the smell.
          </p>
        </div>

        <div className="mt-20 pt-12">
          <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-8">
            Get in Touch
          </h2>
          <div className="space-y-3">
            <p className="font-serif text-base text-primary">
              For inquiries, correspondence, or to share a book recommendation:{' '}
              <a
                href="mailto:hello@pompon.com.au"
                className="text-tertiary underline underline-offset-2 transition-opacity duration-300 hover:opacity-60"
              >
                hello@pompon.com.au
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
