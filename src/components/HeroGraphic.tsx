import {motion, useReducedMotion} from 'motion/react';
import {Check, FileText, Building2, BookOpen, ShieldCheck} from 'lucide-react';

export function HeroGraphic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative pt-3 pb-4 px-1 sm:px-3"
      aria-label="Novera Tax U.S. entity setup and annual IRS compliance illustration"
    >
      {/* Soft floating decorative background shapes */}
      <motion.div
        animate={prefersReducedMotion ? undefined : {y: [0, -6, 0]}}
        transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute -top-4 -right-2 w-40 h-40 rounded-3xl novera-gradient-lavender border border-[#8C96FF]/25 rotate-6 pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        animate={prefersReducedMotion ? undefined : {y: [0, 6, 0]}}
        transition={{duration: 7, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute -bottom-2 -left-2 w-32 h-32 rounded-2xl novera-gradient-mint opacity-65 -rotate-6 pointer-events-none"
        aria-hidden="true"
      />

      {/* Stylized document layers behind the main panel */}
      <div
        className="absolute inset-x-6 top-1 bottom-7 rounded-2xl bg-[#F4F1FF] border border-[#8C96FF]/35 translate-y-[-10px] translate-x-2 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-4 top-2 bottom-6 rounded-2xl bg-[#EEF3FF] border border-[#8C96FF]/45 translate-y-[-4px] translate-x-1 pointer-events-none"
        aria-hidden="true"
      />

      {/* Primary Midnight Navy stylized U.S. entity & compliance panel */}
      <div className="relative bg-[#171B38] border border-[#2B3263] rounded-2xl overflow-hidden shadow-[0_28px_60px_-24px_rgba(23,27,56,0.55)] text-white">
        {/* Selective Royal Violet to Periwinkle accent bar */}
        <div className="h-1.5 w-full novera-gradient-violet" aria-hidden="true" />

        <svg
          className="absolute -right-8 top-4 w-56 h-56 pointer-events-none opacity-45"
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="95" stroke="#8C96FF" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="110" cy="110" r="64" stroke="#48D6A0" strokeWidth="1" strokeOpacity="0.45" />
        </svg>

        <div className="relative z-10 p-6 sm:p-7 space-y-5">
          {/* Header block */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/12">
            <div>
              <p className="text-[12px] font-semibold text-[#48D6A0]">
                Single CPA Oversight
              </p>
              <p className="mt-1 font-display text-[18px] font-semibold text-white">
                Yasir Riaz, CPA
              </p>
              <p className="mt-0.5 font-mono text-[12px] tabular-nums text-[#CBD5E1]">
                Texas License No. 101630
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl novera-gradient-violet text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Compliance checklist */}
          <div className="space-y-3">
            {[
              {
                icon: Building2,
                stage: 'Set-up',
                title: 'Company formation & IRS EIN',
                detail: 'State articles, registered agent, operating agreement, federal tax ID',
                iconTone: 'bg-[#635BFF]/25 text-[#8C96FF] border-[#8C96FF]/40',
              },
              {
                icon: FileText,
                stage: 'Every year',
                title: 'Form 5472 & pro forma Form 1120',
                detail: 'Annual IRS filing prepared and filed by a licensed U.S. CPA',
                iconTone: 'bg-[#48D6A0]/20 text-[#48D6A0] border-[#48D6A0]/35',
              },
              {
                icon: BookOpen,
                stage: 'Bookkeeping',
                title: 'QuickBooks Online & monthly reports',
                detail: 'Reconciled accounts handed straight to the CPA who files your returns',
                iconTone: 'bg-[#635BFF]/25 text-[#8C96FF] border-[#8C96FF]/40',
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
                    delay: 0.1 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.06] border border-white/12"
                >
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.iconTone}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-semibold text-[#8C96FF]">
                        {item.stage}
                      </span>
                      <Check
                        className="w-3.5 h-3.5 text-[#48D6A0] shrink-0"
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

          {/* Abstract ledger geometry + languages footer */}
          <div className="pt-2 space-y-3">
            <div className="grid grid-cols-12 gap-1.5" aria-hidden="true">
              <div className="col-span-5 h-1.5 rounded-full bg-[#635BFF]" />
              <div className="col-span-4 h-1.5 rounded-full bg-[#8C96FF]/75" />
              <div className="col-span-3 h-1.5 rounded-full bg-[#48D6A0]" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#CBD5E1]">
              <span>Remote service for international founders</span>
              <span className="text-[#48D6A0] font-semibold">English &amp; Urdu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
