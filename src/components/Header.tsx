import {BrandLogo} from './BrandLogo';
import {DesktopNavigation} from './DesktopNavigation';
import {MobileNavigation} from './MobileNavigation';
import {PrimaryButton} from './PrimaryButton';

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#E7E9F0]">
      <div className="max-w-[1160px] h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        <BrandLogo variant="light" />
        <DesktopNavigation />
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <PrimaryButton to="/contact" variant="violet" size="sm">
              Book a free consultation
            </PrimaryButton>
          </div>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
