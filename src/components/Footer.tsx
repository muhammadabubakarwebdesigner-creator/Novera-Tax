import {Link} from 'react-router-dom';
import {BrandLogo} from './BrandLogo';
import {PrimaryButton} from './PrimaryButton';
import {SERVICE_GROUPS} from '../data/services';

export function Footer() {
  return (
    <footer className="bg-[#073B32] text-[#FAF7F0] border-t border-[#D6B36A]/35 atelier-dark-pattern">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#D6B36A]/25">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo variant="dark" />
            <p className="font-display text-[20px] font-medium leading-snug text-[#FAF7F0] max-w-md">
              Your U.S. company, set up and kept compliant by a licensed U.S. CPA.
            </p>
            <p className="text-[14px] leading-relaxed text-[#E6F0E9]/80 max-w-sm">
              Led by Yasir Riaz, Texas-licensed Certified Public Accountant (license no. 101630), serving clients remotely outside the United States.
            </p>
            <div className="pt-1">
              <PrimaryButton to="/contact" variant="jade" size="md">
                Book a free consultation
              </PrimaryButton>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-[12.5px] font-semibold tracking-wide text-[#D6B36A] mb-4">
              Navigation
            </h3>
            <ul className="space-y-3 text-[14.5px]">
              {[
                {label: 'Home', to: '/'},
                {label: 'About', to: '/about'},
                {label: 'Services', to: '/services'},
                {label: 'Why Us', to: '/why-us'},
                {label: 'Contact', to: '/contact'},
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#E6F0E9] hover:text-[#D6B36A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-[12.5px] font-semibold tracking-wide text-[#D6B36A] mb-4">
              Service categories
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 text-[14px]">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/services#${group.id}`}
                    className="inline-flex items-baseline gap-2 text-[#E6F0E9] hover:text-[#10B981] transition-colors"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#D6B36A]">
                      {group.number}
                    </span>
                    <span>{group.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#E6F0E9]/70">
          <p>© {new Date().getFullYear()} Novera Tax · Yasir Riaz CPA LLC</p>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span>Texas CPA License No. 101630</span>
            <span aria-hidden="true" className="text-[#D6B36A]/50">·</span>
            <span>English &amp; Urdu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
