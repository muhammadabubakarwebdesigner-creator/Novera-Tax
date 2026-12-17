import {ShieldCheck, Globe2, FileText} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {ConsultationForm} from '../components/ConsultationForm';

export function ContactPage() {
  return (
    <>
      <PageHead
        title="Book a free consultation — Novera Tax"
        description="Request a free consultation with Yasir Riaz, CPA at Novera Tax for U.S. company formation, annual IRS filings, expat returns, or bookkeeping."
        schemaType="ContactPage"
      />

      <section className="pt-12 pb-20 md:pt-16 md:pb-28 bg-[#FAF7F0] atelier-grid-pattern border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-7">
              <div>
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="h-[1px] w-7 bg-[#D6B36A]" aria-hidden="true" />
                  <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B]">
                    Contact Novera Tax
                  </p>
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#073B32] tracking-tight leading-[1.12]">
                  Book a free consultation
                </h1>
                <p className="mt-4 text-[16px] text-[#68756D] leading-relaxed">
                  Share a short overview of your business and what you need help with. Your inquiry goes directly to Yasir Riaz, a Texas-licensed U.S. Certified Public Accountant.
                </p>
              </div>

              <div className="bg-[#073B32] border border-[#D6B36A]/40 rounded-2xl p-6 sm:p-7 space-y-5 text-[#FAF7F0] shadow-[0_24px_48px_-24px_rgba(7,59,50,0.35)]">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B] border border-[#D6B36A]/40 text-[#D6B36A] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#FAF7F0]">
                      Licensed CPA review
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#E6F0E9]/85 leading-relaxed">
                      Texas CPA license no. 101630, registered paid preparer with the IRS.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#D6B36A]/25">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B] border border-[#10B981]/40 text-[#10B981] flex items-center justify-center shrink-0">
                    <Globe2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#FAF7F0]">
                      Plain-language guidance
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#E6F0E9]/85 leading-relaxed">
                      Consultations available in English or Urdu for founders outside the United States.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#D6B36A]/25">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B] border border-[#D6B36A]/40 text-[#D6B36A] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#FAF7F0]">
                      Initial inquiry privacy
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#E6F0E9]/85 leading-relaxed">
                      Please do not include passport numbers, Social Security numbers, bank account details, or personal documents in this form.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
