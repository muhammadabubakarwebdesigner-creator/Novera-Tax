import {motion, useReducedMotion} from 'motion/react';
import {Check, FileText, Building2, BookOpen, ShieldCheck} from 'lucide-react';

export function HeroGraphic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative bg-gradient-to-br from-[#0E1F3D] via-[#13294E] to-[#0D2E42] border border-[#1E3A66] rounded-2xl p-6 sm:p-8 shadow-[0_28px_60px_-24px_rgba(14,31,61,0.5)] overflow-hidden text-white"
      aria-label="Novera Tax U.S. entity setup and annual IRS compliance overview"
    >
      <svg
        className="absolute -right-10 -top-10 w-64 h-64 pointer-events-none opacity-45"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="110" stroke="#14B8A6" strokeWidth="1.2" strokeOpacity="0.45" />
        <circle cx="120" cy="120" r="76" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.5" />
        <circle cx="120" cy="120" r="42" fill="#14B8A6" fillOpacity="0.16" />
      </svg>

      <div className="relative z-10 space-y-5">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/12">
          <div>
            <p className="text-[12px] font-semibold text-[#5EEAD4]">
              Single CPA Oversight
            </p>
            <p className="mt-1 font-display text-[18px] font-semibold text-white">
              Yasir Riaz, CPA
            </p>
            <p className="mt-0.5 font-mono text-[12px] tabular-nums text-[#CBD5E1]">
              Texas License No. 101630
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/20 border border-[#14B8A6]/40 text-[#5EEAD4] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="space-y-3">
          {[
            {
              icon: Building2,
              stage: 'Set-up',
              title: 'Company formation & IRS EIN',
              detail: 'State articles, registered agent, operating agreement, federal tax ID',
              accent: 'bg-[#14B8A6]/20 text-[#5EEAD4] border-[#14B8A6]/35',
            },
            {
              icon: FileText,
              stage: 'Every year',
              title: 'Form 5472 & pro forma Form 1120',
              detail: 'Annual IRS filing prepared and filed by a licensed U.S. CPA',
              accent: 'bg-[#3B82F6]/20 text-[#93C5FD] border-[#3B82F6]/35',
            },
            {
              icon: BookOpen,
              stage: 'Bookkeeping',
              title: 'QuickBooks Online & monthly reports',
              detail: 'Reconciled accounts handed straight to the CPA who files your returns',
              accent: 'bg-[#14B8A6]/20 text-[#5EEAD4] border-[#14B8A6]/35',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? undefined : {opacity: 0, y: 10}}
                animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                transition={{
                  duration: 0.4,
                  delay: 0.12 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.06] border border-white/12 backdrop-blur-xs"
              >
                <div
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.accent}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold text-[#5EEAD4]">
                      {item.stage}
                    </span>
                    <Check
                      className="w-3.5 h-3.5 text-[#14B8A6] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 font-display text-[14px] font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#CBD5E1] leading-snug">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#CBD5E1]">
          <span>Remote service for international founders</span>
          <span className="text-[#5EEAD4] font-semibold">English &amp; Urdu</span>
        </div>
      </div>
    </div>
  );
}
