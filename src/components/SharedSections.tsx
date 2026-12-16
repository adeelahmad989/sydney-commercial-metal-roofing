import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { credentials } from '@/config/site';

/** Compact credential label pills shared across the site. */
export function CredentialsStrip({ dark = false }: { dark?: boolean }) {
  return (
    <section
      aria-label="Verified credentials"
      className={`border-b ${dark ? 'bg-brand-black text-white border-white/15' : 'bg-brand-off border-brand-border'}`}
    >
      <div className="container-site px-site">
        <ul className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
          {credentials.map((cred) => (
            <li
              key={cred.label}
              className="flex flex-col items-center justify-start text-center"
            >
              <p
                className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${dark ? 'border-brand-orange/60 bg-white/5 text-white/80' : 'border-brand-orange/40 bg-white text-brand-grey'}`}
              >
                {cred.label}
              </p>
              <p className="mt-2 text-[18px] font-bold leading-snug sm:text-[19px]">
                {cred.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface CtaSectionProps {
  heading?: string;
  body?: string;
}

/** Bold black conversion section. Single CTA, no competing offers. */
export function CtaSection({
  heading = 'Book a Roof Walk',
  body = 'We inspect the roof with you or your manager, then send a written scope, staging plan and price you can take to your committee or owner. No obligation, no pressure: just the information you need to make a decision.',
}: CtaSectionProps) {
  return (
    <section className="bg-brand-black text-white">
      <div className="container-site px-site">
        <div className="grid gap-10 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <span className="block h-3 w-16 bg-brand-orange" aria-hidden="true" />
            <h2 className="mt-6 h1-internal-fluid font-bold max-w-2xl">{heading}</h2>
            <p className="mt-6 body-fluid text-white/75 max-w-xl">{body}</p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <Link to="/roof-walk" className="btn-on-black w-full sm:w-auto">
              Book a Roof Walk
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <p className="text-[14px] text-white/50 lg:text-right">
              Written scope and staging plan after inspection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
