import {BrandLogo} from './BrandLogo';
import {DesktopNavigation} from './DesktopNavigation';
import {MobileNavigation} from './MobileNavigation';
import {PrimaryButton} from './PrimaryButton';

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 lg:h-[72px] bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E2DBD0]">
      <div className="max-w-[1200px] h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        <BrandLogo variant="light" />
        <DesktopNavigation />
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <PrimaryButton to="/contact" variant="jade" size="sm">
              Book a free consultation
            </PrimaryButton>
          </div>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
