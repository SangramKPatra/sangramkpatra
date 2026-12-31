import { Link } from "react-router-dom";
import { content } from "../content/schema";

export default function Footer() {
  const year = new Date().getFullYear();
  const name = content.profile.name;

  return (
    <footer className="bg-ink-800 border-t border-line py-8" role="contentinfo">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-paper-dim text-sm" role="navigation" aria-label="Legal">
            <Link to="/imprint" className="hover:text-signal transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              Imprint
            </Link>
            <span className="w-px h-4 bg-line mx-2" aria-hidden="true" />
            <Link to="/privacy-policy" className="hover:text-signal transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              Privacy Policy
            </Link>
            <span className="w-px h-4 bg-line mx-2" aria-hidden="true" />
            <Link to="/cookie-policy" className="hover:text-signal transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              Cookie Policy
            </Link>
          </div>
          <p className="text-paper-dim text-sm">
            &copy; {year} {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
