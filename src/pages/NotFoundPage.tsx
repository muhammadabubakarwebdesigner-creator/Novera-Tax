import {Link} from 'react-router-dom';
import {PageHead} from '../components/PageHead';
import {PrimaryButton} from '../components/PrimaryButton';

export function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Page not found | Novera Tax"
        description="Return to the Novera Tax homepage or browse our U.S. company formation, tax compliance, and bookkeeping services."
      />
      <section className="py-24 bg-[#FAF7F0] atelier-grid-pattern border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl bg-[#FFFFFF] border border-[#D6B36A]/45 rounded-2xl p-8 sm:p-10">
            <p className="font-mono text-[13px] font-semibold text-[#8D6E32] mb-2">404</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#073B32]">
              Page not found
            </h1>
            <p className="mt-3 text-[15.5px] text-[#68756D] leading-relaxed">
              The page you requested does not exist. You can return to the homepage or browse the services directory.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <PrimaryButton to="/" variant="jade" size="md">
                Go to Home
              </PrimaryButton>
              <Link
                to="/services"
                className="text-[14px] font-semibold text-[#064E3B] hover:text-[#073B32] underline underline-offset-4 decoration-[#D6B36A]"
              >
                View Services directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
