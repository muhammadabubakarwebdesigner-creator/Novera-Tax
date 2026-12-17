import {ExternalLink, UserRound} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {ABOUT_CONTENT} from '../data/services';
import libraryStudyImg from '../assets/images/editorial_library_study_1797517984742.jpg';

export function AboutPage() {
  return (
    <>
      <PageHead
        title="About Yasir Riaz, CPA — Novera Tax"
        description="Yasir Riaz is a Texas-licensed Certified Public Accountant (license no. 101630) with seven years of Big Four experience serving non-U.S. founders and U.S. expats."
        schemaType="AboutPage"
      />

      {/* Editorial Biography & Portrait Frame */}
      <section className="pt-12 pb-18 md:pt-16 md:pb-22 bg-[#FAF7F0] atelier-grid-pattern border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1px] w-7 bg-[#D6B36A]" aria-hidden="true" />
              <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B]">
                Practice Leadership
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#073B32] tracking-tight">
              {ABOUT_CONTENT.heading}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Dignified Architectural Portrait Frame */}
            <div className="lg:col-span-4 space-y-5">
              <div
                className="bg-[#FFFFFF] border border-[#D6B36A]/50 rounded-2xl p-4 shadow-[0_24px_48px_-24px_rgba(7,59,50,0.22)]"
                aria-label="Portrait frame reserved for Yasir Riaz, CPA"
              >
                <div className="aspect-[4/5] rounded-xl bg-[#073B32] relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-[#FAF7F0]">
                  <svg
                    className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                    viewBox="0 0 320 400"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="160" cy="175" r="118" stroke="#D6B36A" strokeWidth="1" strokeOpacity="0.45" />
                    <circle cx="160" cy="175" r="82" stroke="#10B981" strokeWidth="1" strokeOpacity="0.4" />
                    <line x1="24" y1="312" x2="296" y2="312" stroke="#D6B36A" strokeWidth="0.8" strokeOpacity="0.4" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-xl bg-[#064E3B] border border-[#D6B36A]/50 text-[#D6B36A] flex items-center justify-center mb-5">
                      <UserRound className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <p className="font-display text-[21px] font-semibold text-[#FAF7F0]">
                      Yasir Riaz, CPA
                    </p>
                    <p className="mt-1 text-[13px] text-[#E6F0E9]/80">
                      Yasir Riaz CPA LLC
                    </p>
                    <p className="mt-4 font-mono text-[12px] tabular-nums text-[#D6B36A]">
                      Texas CPA · No. 101630
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3.5 border-t border-[#E2DBD0] flex items-center justify-between text-[12.5px] font-medium text-[#68756D]">
                  <span>Dallas &amp; Pakistan</span>
                  <span className="text-[#064E3B] font-semibold">English · Urdu</span>
                </div>
              </div>
            </div>

            {/* Approved Biography */}
            <div className="lg:col-span-8">
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-2xl p-7 sm:p-11 space-y-6">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-[#202923] leading-[1.78] max-w-[66ch] ${
                      idx === 0 ? 'text-[17px] font-medium text-[#073B32]' : 'text-[15.5px]'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Licensing — Soft Cream Editorial Section */}
      <section className="py-18 md:py-22 bg-[#F3EBDD] border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <p className="text-[12.5px] font-semibold tracking-wide text-[#8D6E32] mb-2">
                    Credentials &amp; Verification
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#073B32] tracking-tight">
                    Qualifications and licensing
                  </h2>
                  <p className="mt-3 text-[14.5px] text-[#68756D] leading-relaxed">
                    Every client engagement is backed by an active Texas CPA license that you can verify independently online.
                  </p>
                </div>

                <div className="rounded-xl overflow-hidden border border-[#D6B36A]/45 bg-[#073B32] p-2">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden">
                    <img
                      src={libraryStudyImg}
                      alt="Private accounting study in emerald timber and warm stone"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                {/* Desktop table */}
                <div className="hidden md:block bg-[#FFFFFF] border border-[#E2DBD0] rounded-2xl overflow-hidden shadow-[0_18px_36px_-22px_rgba(7,59,50,0.16)]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#D6B36A]/35 bg-[#073B32]">
                        <th
                          scope="col"
                          className="py-4 px-6 text-[13px] font-semibold text-[#D6B36A] w-52"
                        >
                          Credential
                        </th>
                        <th
                          scope="col"
                          className="py-4 px-6 text-[13px] font-semibold text-[#FAF7F0]"
                        >
                          Detail
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2DBD0] bg-[#FFFFFF]">
                      {ABOUT_CONTENT.credentials.map((row) => (
                        <tr key={row.credential} className="hover:bg-[#FAF7F0] transition-colors">
                          <td className="py-4 px-6 text-[14.5px] font-semibold text-[#073B32] align-top">
                            {row.credential}
                          </td>
                          <td className="py-4 px-6 text-[15px] text-[#202923]">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="tabular-nums">{row.detail}</span>
                              {row.verifyUrl && row.verifyInstruction && (
                                <a
                                  href={row.verifyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#064E3B] hover:text-[#073B32] underline underline-offset-4 decoration-[#D6B36A] transition-colors"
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
                      className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-xl p-4"
                    >
                      <p className="text-[12.5px] font-semibold text-[#8D6E32]">
                        {row.credential}
                      </p>
                      <p className="mt-1 text-[15px] font-medium text-[#073B32] tabular-nums">
                        {row.detail}
                      </p>
                      {row.verifyUrl && row.verifyInstruction && (
                        <a
                          href={row.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#064E3B] underline underline-offset-4 decoration-[#D6B36A]"
                        >
                          <span>{row.verifyInstruction}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
