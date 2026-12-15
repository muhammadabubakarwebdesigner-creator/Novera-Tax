import {useState, useEffect} from 'react';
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

  const itemClass = (active: boolean) =>
    `flex items-center justify-between py-3.5 text-[16px] font-medium border-b border-[#E7E9F0] transition-colors ${
      active ? 'text-[#635BFF] font-semibold' : 'text-[#171B38]'
    }`;

  return (
    <div className="lg:hidden flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E7E9F0] bg-white text-[#171B38] hover:bg-[#F4F1FF] transition-colors"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="fixed inset-x-0 top-16 bottom-0 z-50 bg-[#FFFFFF] border-t border-[#E7E9F0] overflow-y-auto px-5 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <Link to="/" className={itemClass(pathname === '/')}>
                <span>Home</span>
              </Link>
              <Link to="/about" className={itemClass(pathname === '/about')}>
                <span>About</span>
              </Link>

              <div className="border-b border-[#E7E9F0]">
                <div className="flex items-center justify-between">
                  <Link
                    to="/services"
                    className={`flex-1 py-3.5 text-[16px] font-medium ${
                      pathname.startsWith('/services')
                        ? 'text-[#635BFF] font-semibold'
                        : 'text-[#171B38]'
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    onClick={() => setCategoriesExpanded((prev) => !prev)}
                    aria-expanded={categoriesExpanded}
                    aria-label="Toggle service categories"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#626B80]"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        categoriesExpanded ? 'rotate-180 text-[#635BFF]' : ''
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
                      className="pb-3 pl-2 grid grid-cols-1 gap-1"
                    >
                      {SERVICE_GROUPS.map((group) => (
                        <Link
                          key={group.id}
                          to={`/services#${group.id}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2.5 py-2 px-2 rounded-md text-[14px] text-[#626B80] hover:text-[#171B38] hover:bg-[#F4F1FF]"
                        >
                          <span className="font-mono text-[11px] tabular-nums text-[#635BFF] font-semibold">
                            {group.number}
                          </span>
                          <span>{group.title}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/why-us" className={itemClass(pathname === '/why-us')}>
                <span>Why us</span>
              </Link>
              <Link to="/contact" className={itemClass(pathname === '/contact')}>
                <span>Contact</span>
              </Link>

              <div className="mt-7">
                <PrimaryButton
                  to="/contact"
                  variant="violet"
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
    </div>
  );
}
