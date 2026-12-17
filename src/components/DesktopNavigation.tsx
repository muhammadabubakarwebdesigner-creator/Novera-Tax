import {useState, useRef, useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ChevronDown, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {SERVICE_GROUPS, getServicesByGroup} from '../data/services';

export function DesktopNavigation() {
  const {pathname} = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  const openMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 160);
  };

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? 'text-[#073B32] font-semibold after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[2px] after:bg-[#D6B36A]'
        : 'text-[#68756D] hover:text-[#064E3B]'
    }`;

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:flex items-center gap-7"
    >
      <Link to="/" className={navLinkClass(pathname === '/')}>
        Home
      </Link>
      <Link to="/about" className={navLinkClass(pathname === '/about')}>
        About
      </Link>

      <div
        ref={containerRef}
        className="relative"
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      >
        <div className="flex items-center">
          <Link
            to="/services"
            className={`${navLinkClass(isServicesActive)} inline-flex items-center gap-1`}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                servicesOpen ? 'rotate-180 text-[#064E3B]' : 'text-[#68756D]'
              }`}
              aria-hidden="true"
            />
          </Link>
        </div>

        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 4}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="fixed left-1/2 -translate-x-1/2 top-[72px] pt-2 z-50 w-[min(1080px,95vw)]"
            >
              <div className="bg-[#FFFFFF] border border-[#D6B36A]/45 rounded-xl shadow-[0_28px_60px_-22px_rgba(7,59,50,0.28)] overflow-hidden grid grid-cols-12">
                {/* Left Emerald Editorial Summary Column */}
                <div className="col-span-3 bg-[#073B32] text-[#FAF7F0] p-6 flex flex-col justify-between border-r border-[#D6B36A]/25">
                  <div>
                    <p className="text-[11.5px] font-semibold tracking-wide text-[#D6B36A]">
                      Novera Tax Practice
                    </p>
                    <p className="mt-2.5 font-display text-[20px] font-semibold leading-snug text-[#FAF7F0]">
                      21 U.S. CPA &amp; Compliance Services
                    </p>
                    <p className="mt-3 text-[13px] text-[#E6F0E9]/85 leading-relaxed">
                      Organized across eight lifecycle stages from structure consultation to annual IRS filings and QuickBooks bookkeeping.
                    </p>
                  </div>
                  <div className="pt-5 border-t border-[#D6B36A]/25">
                    <Link
                      to="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10B981] hover:text-[#FAF7F0] transition-colors"
                    >
                      <span>View Services directory</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Right 4-Column Service Stage Matrix */}
                <div className="col-span-9 p-6 bg-[#FAF7F0]/55">
                  <div className="grid grid-cols-4 gap-x-5 gap-y-5">
                    {SERVICE_GROUPS.map((group) => {
                      const groupServices = getServicesByGroup(group.id);
                      return (
                        <div key={group.id} className="space-y-2">
                          <Link
                            to={`/services#${group.id}`}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-baseline gap-2 text-[12.5px] font-semibold text-[#073B32] hover:text-[#064E3B] transition-colors pb-1.5 border-b border-[#E2DBD0]"
                          >
                            <span className="font-mono text-[11px] tabular-nums text-[#8D6E32]">
                              {group.number}
                            </span>
                            <span className="font-display text-[13.5px]">{group.title}</span>
                          </Link>
                          <ul className="space-y-1">
                            {groupServices.map((srv) => (
                              <li key={srv.slug}>
                                <Link
                                  to={`/services/${srv.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="block py-1 text-[12.5px] text-[#68756D] hover:text-[#064E3B] hover:translate-x-0.5 transition-all leading-snug"
                                >
                                  {srv.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Link to="/why-us" className={navLinkClass(pathname === '/why-us')}>
        Why Us
      </Link>
      <Link to="/contact" className={navLinkClass(pathname === '/contact')}>
        Contact
      </Link>
    </nav>
  );
}
