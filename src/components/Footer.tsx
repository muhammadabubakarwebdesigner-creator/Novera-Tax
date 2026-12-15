import {Link} from 'react-router-dom';
import {BrandLogo} from './BrandLogo';
import {PrimaryButton} from './PrimaryButton';
import {SERVICE_GROUPS} from '../data/services';

export function Footer() {
  return (
    <footer className="bg-[#171B38] text-[#E7E9F0] border-t border-[#252B54] relative overflow-hidden">
      <div
        className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-[#635BFF]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-[14.5px] leading-relaxed text-[#CBD5E1] max-w-sm">
              U.S. company formation, annual IRS compliance, expat tax returns, and QuickBooks Online bookkeeping led by Texas-licensed CPA Yasir Riaz.
            </p>
            <div>
              <PrimaryButton to="/contact" variant="violet" size="md">
                Book a free consultation
              </PrimaryButton>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-[13px] font-semibold text-[#48D6A0] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link to="/" className="text-[#E7E9F0] hover:text-[#8C96FF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#E7E9F0] hover:text-[#8C96FF] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#E7E9F0] hover:text-[#8C96FF] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="text-[#E7E9F0] hover:text-[#8C96FF] transition-colors">
                  Why us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#E7E9F0] hover:text-[#8C96FF] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-[13px] font-semibold text-[#8C96FF] mb-4">
              Service categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/services#${group.id}`}
                    className="text-[#E7E9F0] hover:text-[#48D6A0] transition-colors"
                  >
                    {group.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#9AA4B8]">
          <p>© {new Date().getFullYear()} Novera Tax · Yasir Riaz CPA LLC</p>
          <p>Texas CPA License No. 101630</p>
        </div>
      </div>
    </footer>
  );
}
