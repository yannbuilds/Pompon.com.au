export default function Footer() {
  return (
    <footer className="mt-auto pt-20 pb-12">
      <div className="mx-auto max-w-[800px] px-6">
        <div className="flex items-center justify-center gap-8 mb-6">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            Twitter
          </a>
          <a
            href="mailto:hello@pompon.com.au"
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            Email
          </a>
        </div>
        <p className="text-center font-sans text-xs uppercase tracking-[0.05em] text-secondary">
          &copy; Yann Pompon
        </p>
      </div>
    </footer>
  );
}
