export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#hero" className="text-lg font-bold tracking-tight">
            <span className="gradient-text">Port</span>
            <span className="text-foreground">folio</span>
          </a>

          {/* Copyright */}
          <p className="text-sm text-text-secondary">
            © {new Date().getFullYear()} All rights reserved. Built with{" "}
            <span className="text-accent-light">Next.js</span> &{" "}
            <span className="text-accent-light">Tailwind</span>.
          </p>

          {/* Back to top */}
          <a
            href="#hero"
            className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-accent-light hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 15.75l7.5-7.5 7.5 7.5"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
