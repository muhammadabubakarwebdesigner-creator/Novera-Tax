import {useState, useEffect} from 'react';
import {createPortal} from 'react-dom';
import {Link, useLocation} from 'react-router-dom';
import {Menu, X, ChevronDown} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {SERVICE_GROUPS} from '../data/services';
import {PrimaryButton} from './PrimaryButton';

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const {pathname} = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  const itemClass = (active: boolean) =>
    `flex items-center justify-between min-h-[50px] py-3.5 text-[17px] font-display font-medium border-b border-[#E2DBD0] transition-colors ${
      active ? 'text-[#064E3B] font-semibold' : 'text-[#073B32] hover:text-[#064E3B]'
    }`;

  const drawer = (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation-panel"
          initial={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
          animate={{opacity: 1, y: 0}}
          exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
          transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="lg:hidden fixed top-16 left-0 right-0 bottom-0 w-full h-[calc(100dvh-4rem)] z-50 bg-[#FAF7F0] border-t border-[#E2DBD0] overflow-y-auto px-5 py-6 shadow-[0_24px_48px_-20px_rgba(7,59,50,0.24)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col pb-10">
            <Link
              to="/"
              onClick={closeMenu}
              className={itemClass(pathname === '/')}
            >
              <span>Home</span>
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className={itemClass(pathname === '/about')}
            >
              <span>About</span>
            </Link>

            <div className="border-b border-[#E2DBD0]">
              <div className="flex items-center justify-between min-h-[50px]">
                <Link
                  to="/services"
                  onClick={closeMenu}
                  className={`flex-1 py-3.5 text-[17px] font-display font-medium ${
                    pathname.startsWith('/services')
                      ? 'text-[#064E3B] font-semibold'
                      : 'text-[#073B32] hover:text-[#064E3B]'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setCategoriesExpanded((prev) => !prev)}
                  aria-expanded={categoriesExpanded}
                  aria-label="Toggle service categories"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#68756D] hover:text-[#064E3B]"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      categoriesExpanded ? 'rotate-180 text-[#064E3B]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <AnimatePresence>
                {categoriesExpanded && (
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.15}}
                    className="pb-3.5 pl-2 grid grid-cols-1 gap-1"
                  >
                    {SERVICE_GROUPS.map((group) => (
                      <Link
                        key={group.id}
                        to={`/services#${group.id}`}
                        onClick={closeMenu}
                        className="flex items-center gap-3 min-h-[44px] py-2 px-2.5 rounded-md text-[14.5px] text-[#68756D] hover:text-[#073B32] hover:bg-[#E6F0E9]"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-[#8D6E32] font-semibold">
                          {group.number}
                        </span>
                        <span>{group.title}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/why-us"
              onClick={closeMenu}
              className={itemClass(pathname === '/why-us')}
            >
              <span>Why Us</span>
            </Link>
            <Link
              to="/contact"
              onClick={closeMenu}
              className={itemClass(pathname === '/contact')}
            >
              <span>Contact</span>
            </Link>

            <div className="mt-8 pt-4">
              <PrimaryButton
                to="/contact"
                onClick={closeMenu}
                variant="jade"
                size="lg"
                className="w-full"
              >
                Book a free consultation
              </PrimaryButton>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2DBD0] bg-[#FFFFFF] text-[#073B32] hover:bg-[#E6F0E9] transition-colors"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </div>
  );
}
