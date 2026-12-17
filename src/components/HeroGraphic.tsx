import {ShieldCheck, Check} from 'lucide-react';
import heroAdvisoryImg from '../assets/images/hero_advisory_suite_1797517984412.jpg';

export function HeroGraphic() {
  return (
    <div
      className="relative"
      aria-label="Novera Tax U.S. company setup and annual IRS compliance overview"
    >
      {/* Editorial Framed Image Composition */}
      <div className="relative rounded-2xl border border-[#D6B36A]/50 bg-[#073B32] p-2.5 sm:p-3 shadow-[0_30px_64px_-24px_rgba(7,59,50,0.38)]">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#064E3B]">
          <img
            src={heroAdvisoryImg}
            alt="Private CPA financial advisory desk in rich emerald marble, champagne brass, and cream linen"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#073B32]/90 via-[#073B32]/25 to-transparent"
            aria-hidden="true"
          />

          {/* Top-right verified license caption inside image frame */}
          <div className="absolute top-4 right-4 bg-[#073B32]/90 backdrop-blur-sm border border-[#D6B36A]/45 rounded-lg px-3.5 py-2 text-right">
            <p className="text-[11px] font-medium text-[#D6B36A]">
              Texas Licensed CPA
            </p>
            <p className="font-mono text-[12.5px] tabular-nums font-medium text-[#FAF7F0]">
              License No. 101630
            </p>
          </div>
        </div>

        {/* Lower Rich Emerald Practice Dossier Panel */}
        <div className="mt-2.5 rounded-xl bg-[#064E3B] border border-[#D6B36A]/30 p-5 sm:p-6 text-[#FAF7F0]">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D6B36A]/25">
            <div>
              <p className="text-[11.5px] font-semibold tracking-wide text-[#D6B36A]">
                One Accountable CPA Practice
              </p>
              <p className="mt-0.5 font-display text-[19px] font-semibold text-[#FAF7F0]">
                Yasir Riaz CPA LLC
              </p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#073B32] border border-[#D6B36A]/40 text-[#D6B36A] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>

          <div className="divide-y divide-[#FAF7F0]/12">
            {[
              {
                num: '01',
                title: 'Formation & IRS EIN',
                meta: 'State articles, registered agent, federal tax ID',
              },
              {
                num: '02',
                title: 'Form 5472 & Pro Forma Form 1120',
                meta: 'Required annual IRS compliance for foreign-owned LLCs',
              },
              {
                num: '03',
                title: 'QuickBooks Online & Monthly Reports',
                meta: 'Reconciled books handed directly to your CPA',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="py-3 first:pt-3.5 last:pb-1 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-[11.5px] tabular-nums text-[#D6B36A] mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-sans text-[13.5px] font-semibold text-[#FAF7F0]">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#E6F0E9]/75 leading-snug">
                      {item.meta}
                    </p>
                  </div>
                </div>
                <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-1" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
