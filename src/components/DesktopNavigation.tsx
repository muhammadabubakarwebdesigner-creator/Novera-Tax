import {useState, useRef, useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ChevronDown, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {SERVICE_GROUPS} from '../data/services';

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
    }, 140);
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
        ? 'text-[#171B38] font-semibold after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[2px] after:bg-[#635BFF]'
        : 'text-[#626B80] hover:text-[#635BFF]'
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
                servicesOpen ? 'rotate-180 text-[#635BFF]' : 'text-[#626B80]'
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
              className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[560px]"
            >
              <div className="bg-white border border-[#E7E9F0] rounded-xl shadow-[0_20px_44px_-14px_rgba(23,27,56,0.18)] p-5">
                <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#E7E9F0]">
                  <span className="text-[12px] font-semibold text-[#626B80]">
                    Service categories
                  </span>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#635BFF] hover:text-[#171B38] transition-colors"
                  >
                    <span>View full directory</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {SERVICE_GROUPS.map((group) => (
                    <Link
                      key={group.id}
                      to={`/services#${group.id}`}
                      onClick={() => setServicesOpen(false)}
                      className="flex items-baseline gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#F4F1FF] transition-colors group"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#635BFF] font-semibold">
                        {group.number}
                      </span>
                      <span className="text-[13.5px] font-medium text-[#20243A] group-hover:text-[#171B38]">
                        {group.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Link to="/why-us" className={navLinkClass(pathname === '/why-us')}>
        Why us
      </Link>
      <Link to="/contact" className={navLinkClass(pathname === '/contact')}>
        Contact
      </Link>
    </nav>
  );
}
