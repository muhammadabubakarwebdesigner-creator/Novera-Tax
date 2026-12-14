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

      <section className="pt-12 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-white via-[#F6F9FC] to-[#F6F9FC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[13px] font-semibold text-[#0A7B70] mb-3">
                  Contact Novera Tax
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1F3D] tracking-tight">
                  Book a free consultation
                </h1>
                <p className="mt-4 text-[16px] text-[#526277] leading-relaxed">
                  Share a short overview of your business and what you need help with. Your inquiry goes directly to Yasir Riaz, a Texas-licensed U.S. Certified Public Accountant.
                </p>
              </div>

              <div className="bg-[#0E1F3D] border border-[#1E3A66] rounded-2xl p-6 space-y-4 text-white shadow-[0_20px_40px_-24px_rgba(14,31,61,0.45)]">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#14B8A6]/20 border border-[#14B8A6]/35 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-white">
                      Licensed CPA review
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#CBD5E1] leading-relaxed">
                      Texas CPA license no. 101630, registered paid preparer with the IRS.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-white/12">
                  <div className="w-9 h-9 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6]/35 text-[#93C5FD] flex items-center justify-center shrink-0">
                    <Globe2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-white">
                      Plain-language guidance
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#CBD5E1] leading-relaxed">
                      Consultations available in English or Urdu for founders outside the United States.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-white/12">
                  <div className="w-9 h-9 rounded-lg bg-[#14B8A6]/20 border border-[#14B8A6]/35 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-white">
                      Initial inquiry privacy
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#CBD5E1] leading-relaxed">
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
