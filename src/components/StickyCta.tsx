import { useEffect, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';

/** Pages where the visitor is already booking, so the bar would only get in the way. */
const HIDDEN_ON = ['/roof-walk', '/thank-you'];

/** Frosted-glass call-to-action bar pinned to the bottom of the screen after the first scroll. */
export function StickyCta() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const distanceToEnd =
        document.documentElement.scrollHeight - (scrolled + window.innerHeight);
      setVisible(scrolled > 480 && distanceToEnd > 160);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <aside
      aria-label="Book a roof walk"
      aria-hidden={!visible}
      data-testid="sticky-cta"
      data-visible={visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-3 transition-all duration-300 sm:px-6 sm:pb-5 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="glass-dark mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-[2px] p-2.5 sm:gap-6 sm:p-3 sm:pl-6">
        <div className="hidden min-w-0 sm:block">
          <p className="truncate font-display text-[15px] font-bold text-white sm:text-[17px]">
            Planning a commercial re-roof?
          </p>
          <p className="hidden truncate text-[13px] text-white/70 sm:block">
            Written scope, staging plan and price after one roof walk.
          </p>
        </div>
        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          {site.phone ? (
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              tabIndex={visible ? 0 : -1}
              className="btn-outline-white hidden !min-h-[44px] !px-5 !py-2.5 md:inline-flex"
            >
              Call {site.phone}
            </a>
          ) : (
            <Link
              to="/commercial-roof-cost"
              tabIndex={visible ? 0 : -1}
              className="btn-outline-white hidden !min-h-[44px] !px-5 !py-2.5 md:inline-flex"
            >
              See Cost Guide
            </Link>
          )}
          <Link
            to="/roof-walk"
            tabIndex={visible ? 0 : -1}
            className="btn-on-black !min-h-[44px] w-full !px-4 !py-2.5 sm:w-auto sm:!px-6"
          >
            Book a Roof Walk
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
