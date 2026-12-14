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

      {/* Header & Biography */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-gradient-to-b from-white via-[#F6F9FC] to-[#F6F9FC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-semibold text-[#0A7B70] mb-3">
              Practice Leadership
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1F3D] tracking-tight">
              {ABOUT_CONTENT.heading}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Dignified Portrait Placeholder Area */}
            <div className="lg:col-span-4">
              <div
                className="bg-white border border-[#DCE4EE] rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgba(14,31,61,0.2)]"
                aria-label="Portrait frame reserved for Yasir Riaz, CPA"
              >
                <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-[#0E1F3D] via-[#142B52] to-[#0D2E42] relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white">
                  <svg
                    className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                    viewBox="0 0 320 400"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="160" cy="175" r="110" stroke="#14B8A6" strokeWidth="1.2" strokeOpacity="0.55" />
                    <circle cx="160" cy="175" r="78" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.45" />
                    <line x1="0" y1="310" x2="320" y2="310" stroke="#14B8A6" strokeWidth="1" strokeOpacity="0.3" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/20 border border-[#14B8A6]/45 text-[#5EEAD4] flex items-center justify-center mb-4">
                      <UserRound className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <p className="font-display text-[18px] font-semibold text-white">
                      Yasir Riaz, CPA
                    </p>
                    <p className="mt-1 text-[13px] text-[#CBD5E1]">
                      Yasir Riaz CPA LLC
                    </p>
                    <p className="mt-3 font-mono text-[12px] tabular-nums text-[#5EEAD4]">
                      Texas CPA · No. 101630
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#DCE4EE] flex items-center justify-between text-[12.5px] font-medium text-[#526277]">
                  <span>Dallas &amp; Pakistan</span>
                  <span className="text-[#0A7B70]">English · Urdu</span>
                </div>
              </div>
            </div>

            {/* Approved Biography */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-[#DCE4EE] rounded-2xl p-7 sm:p-10 space-y-5 shadow-[0_14px_34px_-24px_rgba(14,31,61,0.12)]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] text-[#1E293B] leading-[1.75] max-w-[68ch]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Table */}
      <section className="py-16 md:py-20 bg-white border-t border-[#DCE4EE]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-8">
              <p className="text-[13px] font-semibold text-[#1D4ED8] mb-2">
                Credentials &amp; Verification
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
                Qualifications and licensing
              </h2>
            </div>

            {/* Desktop table + mobile stacked cards */}
            <div className="hidden md:block bg-white border border-[#DCE4EE] rounded-2xl overflow-hidden shadow-[0_12px_28px_-20px_rgba(14,31,61,0.16)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1E3A66] bg-[#0E1F3D]">
                    <th
                      scope="col"
                      className="py-3.5 px-6 text-[13px] font-semibold text-[#5EEAD4] w-56"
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
                <tbody className="divide-y divide-[#DCE4EE] bg-white">
                  {ABOUT_CONTENT.credentials.map((row) => (
                    <tr key={row.credential} className="hover:bg-[#F6F9FC] transition-colors">
                      <td className="py-4 px-6 text-[14.5px] font-semibold text-[#0E1F3D] align-top">
                        {row.credential}
                      </td>
                      <td className="py-4 px-6 text-[15px] text-[#1E293B]">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="tabular-nums">{row.detail}</span>
                          {row.verifyUrl && row.verifyInstruction && (
                            <a
                              href={row.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0A7B70] hover:text-[#1D4ED8] underline underline-offset-4 transition-colors"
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
                  className="bg-[#F6F9FC] border border-[#DCE4EE] rounded-xl p-4"
                >
                  <p className="text-[12.5px] font-semibold text-[#0A7B70]">
                    {row.credential}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-[#0E1F3D] tabular-nums">
                    {row.detail}
                  </p>
                  {row.verifyUrl && row.verifyInstruction && (
                    <a
                      href={row.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1D4ED8] underline underline-offset-4"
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
