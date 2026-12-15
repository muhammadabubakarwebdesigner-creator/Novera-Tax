import {ExternalLink, UserRound} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {ABOUT_CONTENT} from '../data/services';

export function AboutPage() {
  return (
    <>
      <PageHead
        title="About Yasir Riaz, CPA — Novera Tax"
        description="Yasir Riaz is a Texas-licensed Certified Public Accountant (license no. 101630) with seven years of Big Four experience serving non-U.S. founders and U.S. expats."
        schemaType="AboutPage"
      />

      {/* Header & Biography — Warm Cream to White */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-gradient-to-b from-[#FFF9F0] via-white to-[#FFFFFF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-semibold text-[#635BFF] mb-3">
              Practice Leadership
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171B38] tracking-tight">
              {ABOUT_CONTENT.heading}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Dignified Portrait Placeholder Area */}
            <div className="lg:col-span-4">
              <div
                className="bg-white border border-[#E7E9F0] rounded-2xl p-6 shadow-[0_20px_44px_-24px_rgba(23,27,56,0.2)]"
                aria-label="Portrait frame reserved for Yasir Riaz, CPA"
              >
                <div className="aspect-[4/5] rounded-xl bg-[#171B38] relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white">
                  <div className="absolute top-0 inset-x-0 h-1.5 novera-gradient-violet" aria-hidden="true" />
                  <svg
                    className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                    viewBox="0 0 320 400"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="160" cy="175" r="112" stroke="#8C96FF" strokeWidth="1.2" strokeOpacity="0.45" />
                    <circle cx="160" cy="175" r="78" stroke="#48D6A0" strokeWidth="1.2" strokeOpacity="0.45" />
                    <line x1="0" y1="312" x2="320" y2="312" stroke="#635BFF" strokeWidth="1" strokeOpacity="0.4" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#635BFF]/25 border border-[#8C96FF]/45 text-[#48D6A0] flex items-center justify-center mb-4">
                      <UserRound className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <p className="font-display text-[18px] font-semibold text-white">
                      Yasir Riaz, CPA
                    </p>
                    <p className="mt-1 text-[13px] text-[#CBD5E1]">
                      Yasir Riaz CPA LLC
                    </p>
                    <p className="mt-3 font-mono text-[12px] tabular-nums text-[#48D6A0]">
                      Texas CPA · No. 101630
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E7E9F0] flex items-center justify-between text-[12.5px] font-medium text-[#626B80]">
                  <span>Dallas &amp; Pakistan</span>
                  <span className="text-[#635BFF] font-semibold">English · Urdu</span>
                </div>
              </div>
            </div>

            {/* Approved Biography */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-[#E7E9F0] rounded-2xl p-7 sm:p-10 space-y-5 shadow-[0_14px_34px_-24px_rgba(23,27,56,0.12)]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] text-[#20243A] leading-[1.75] max-w-[68ch]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Table — Pale Blue Section */}
      <section className="py-16 md:py-20 bg-[#EEF3FF] border-t border-[#E7E9F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-8">
              <p className="text-[13px] font-semibold text-[#635BFF] mb-2">
                Credentials &amp; Verification
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171B38] tracking-tight">
                Qualifications and licensing
              </h2>
            </div>

            {/* Desktop table + mobile stacked cards */}
            <div className="hidden md:block bg-white border border-[#E7E9F0] rounded-2xl overflow-hidden shadow-[0_14px_32px_-20px_rgba(23,27,56,0.16)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#252B54] bg-[#171B38]">
                    <th
                      scope="col"
                      className="py-3.5 px-6 text-[13px] font-semibold text-[#48D6A0] w-56"
                    >
                      Credential
                    </th>
                    <th
                      scope="col"
                      className="py-3.5 px-6 text-[13px] font-semibold text-white"
                    >
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E9F0] bg-white">
                  {ABOUT_CONTENT.credentials.map((row) => (
                    <tr key={row.credential} className="hover:bg-[#F4F1FF]/55 transition-colors">
                      <td className="py-4 px-6 text-[14.5px] font-semibold text-[#171B38] align-top">
                        {row.credential}
                      </td>
                      <td className="py-4 px-6 text-[15px] text-[#20243A]">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="tabular-nums">{row.detail}</span>
                          {row.verifyUrl && row.verifyInstruction && (
                            <a
                              href={row.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#635BFF] hover:text-[#171B38] underline underline-offset-4 transition-colors"
                            >
                              <span>{row.verifyInstruction}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile structured cards */}
            <div className="md:hidden space-y-3">
              {ABOUT_CONTENT.credentials.map((row) => (
                <div
                  key={row.credential}
                  className="bg-white border border-[#E7E9F0] rounded-xl p-4"
                >
                  <p className="text-[12.5px] font-semibold text-[#635BFF]">
                    {row.credential}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-[#171B38] tabular-nums">
                    {row.detail}
                  </p>
                  {row.verifyUrl && row.verifyInstruction && (
                    <a
                      href={row.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#635BFF] underline underline-offset-4"
                    >
                      <span>{row.verifyInstruction}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
