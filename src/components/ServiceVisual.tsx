import {motion, useReducedMotion} from 'motion/react';
import {
  Building2,
  FileText,
  Landmark,
  BookOpen,
  Scale,
  Globe2,
  ShieldCheck,
  FolderCheck,
  ReceiptText,
  Layers,
} from 'lucide-react';
import {ServiceItem} from '../data/services';

interface ServiceVisualProps {
  service: ServiceItem;
}

export function ServiceVisual({service}: ServiceVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: {opacity: 0, y: 10},
        animate: {opacity: 1, y: 0},
        transition: {duration: 0.4, ease: [0.16, 1, 0.3, 1] as const},
      };

  const renderGraphic = () => {
    switch (service.slug) {
      case 'structure-consultation':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#8C96FF]/40 bg-[#F4F1FF] p-4">
                <p className="font-mono text-[11px] text-[#635BFF] font-semibold">Entity Option</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#171B38]">LLC</p>
              </div>
              <div className="rounded-xl border border-[#48D6A0]/45 bg-[#E8F8F1] p-4">
                <p className="font-mono text-[11px] text-[#0F7652] font-semibold">Entity Option</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#171B38]">
                  Corporation
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-[#E7E9F0] bg-[#EEF3FF] p-4">
              <p className="text-[12px] font-semibold text-[#626B80] mb-2.5">
                State fit review
              </p>
              <div className="grid grid-cols-3 gap-2">
                {['Wyoming', 'Delaware', 'Texas'].map((state) => (
                  <div
                    key={state}
                    className="bg-white border border-[#E7E9F0] rounded-lg px-3 py-2 text-center text-[13px] font-semibold text-[#171B38]"
                  >
                    {state}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'company-formation':
        return (
          <div className="space-y-3">
            {[
              {num: '01', title: 'Articles', sub: 'Filed with the state', tone: 'text-[#635BFF]', bg: 'bg-[#F4F1FF]'},
              {num: '02', title: 'Registered agent', sub: 'Arranged for state notices', tone: 'text-[#0F7652]', bg: 'bg-[#E8F8F1]'},
              {num: '03', title: 'Operating agreement', sub: 'Prepared for the company', tone: 'text-[#635BFF]', bg: 'bg-[#EEF3FF]'},
            ].map((doc) => (
              <div
                key={doc.num}
                className={`flex items-center gap-4 rounded-xl border border-[#E7E9F0] p-4 ${doc.bg}`}
              >
                <span className={`font-mono text-[12px] tabular-nums font-semibold ${doc.tone}`}>
                  {doc.num}
                </span>
                <div>
                  <p className="font-display text-[14.5px] font-semibold text-[#171B38]">
                    {doc.title}
                  </p>
                  <p className="text-[13px] text-[#626B80]">{doc.sub}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'ein-from-the-irs':
        return (
          <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 space-y-4 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
              <div>
                <p className="font-mono text-[11px] text-[#48D6A0]">IRS Federal Tax ID</p>
                <p className="mt-0.5 font-display text-[16px] font-semibold text-white">
                  Employer Identification Number
                </p>
              </div>
              <Landmark className="w-5 h-5 text-[#8C96FF]" aria-hidden="true" />
            </div>
            <div className="rounded-lg bg-white/[0.07] border border-white/15 p-4 flex items-center justify-between">
              <span className="text-[13.5px] text-[#CBD5E1]">Owner profile</span>
              <span className="text-[13.5px] font-semibold text-[#48D6A0]">
                No U.S. Social Security number
              </span>
            </div>
          </div>
        );

      case 'getting-paid-guidance':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E7E9F0] bg-[#EEF3FF] p-4">
                <Landmark className="w-4 h-4 text-[#635BFF] mb-2" aria-hidden="true" />
                <p className="font-display text-[14px] font-semibold text-[#171B38]">
                  U.S. banks
                </p>
                <p className="mt-1 text-[12.5px] text-[#626B80]">
                  Foreign owner questions
                </p>
              </div>
              <div className="rounded-xl border border-[#E7E9F0] bg-[#E8F8F1] p-4">
                <ReceiptText className="w-4 h-4 text-[#0F7652] mb-2" aria-hidden="true" />
                <p className="font-display text-[14px] font-semibold text-[#171B38]">
                  Payment processors
                </p>
                <p className="mt-1 text-[12.5px] text-[#626B80]">
                  Onboarding review
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-[#171B38] p-4 flex items-center gap-3 text-white">
              <FolderCheck className="w-4 h-4 text-[#48D6A0] shrink-0" aria-hidden="true" />
              <p className="text-[13.5px] font-medium">
                Documents prepared in advance for foreign owners
              </p>
            </div>
          </div>
        );

      case 'form-5472-pro-forma-1120':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 text-white">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[12px] text-[#48D6A0] font-medium">
                  IRS Annual Filing Pair
                </span>
                <ShieldCheck className="w-4 h-4 text-[#8C96FF]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#8C96FF]">Form 5472</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-white">
                    Information Return
                  </p>
                </div>
                <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#48D6A0]">Form 1120</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-white">
                    Pro Forma Cover
                  </p>
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#626B80] px-1">
              Foreign-owned single-member LLCs · Prepared and filed by a CPA
            </p>
          </div>
        );

      case 'state-compliance':
        return (
          <div className="space-y-3">
            {[
              {item: 'Annual reports', bg: 'bg-[#F4F1FF]'},
              {item: 'Franchise tax filings', bg: 'bg-[#EEF3FF]'},
              {item: 'Registered agent renewal', bg: 'bg-[#E8F8F1]'},
            ].map((row, idx) => (
              <div
                key={row.item}
                className={`flex items-center justify-between rounded-xl border border-[#E7E9F0] px-4 py-3.5 ${row.bg}`}
              >
                <span className="text-[14px] font-semibold text-[#171B38]">{row.item}</span>
                <span className="font-mono text-[11.5px] font-semibold text-[#635BFF]">
                  Tracked 0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        );

      case 'corporate-partnership-compliance':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                {form: 'Form 1120', entity: 'C Corp', bg: 'bg-[#F4F1FF] border-[#8C96FF]/35', color: 'text-[#635BFF]'},
                {form: 'Form 1120-S', entity: 'S Corp', bg: 'bg-[#EEF3FF] border-[#8C96FF]/35', color: 'text-[#635BFF]'},
                {form: 'Form 1065', entity: 'Partnership / Multi-LLC', bg: 'bg-[#E8F8F1] border-[#48D6A0]/45', color: 'text-[#0F7652]'},
              ].map((card) => (
                <div
                  key={card.form}
                  className={`rounded-xl border p-3.5 ${card.bg}`}
                >
                  <p className={`font-mono text-[11.5px] font-semibold ${card.color}`}>{card.form}</p>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#171B38] leading-snug">
                    {card.entity}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#171B38] p-4 flex items-center justify-between text-white">
              <span className="text-[13.5px] font-semibold text-[#48D6A0]">
                Owner Schedules K-1
              </span>
              <span className="text-[12.5px] text-[#CBD5E1]">
                &amp; owner returns where required
              </span>
            </div>
          </div>
        );

      case 'quickbooks-online-setup':
        return (
          <div className="space-y-3">
            {[
              {label: 'Company file', note: 'Configured for your U.S. entity', bg: 'bg-[#F4F1FF]'},
              {label: 'Chart of accounts', note: 'Structured from day one', bg: 'bg-[#EEF3FF]'},
              {label: 'Bank & payment-processor feeds', note: 'Connected cleanly', bg: 'bg-[#E8F8F1]'},
            ].map((row) => (
              <div
                key={row.label}
                className={`rounded-xl border border-[#E7E9F0] p-4 flex items-center justify-between gap-3 ${row.bg}`}
              >
                <span className="text-[14px] font-semibold text-[#171B38]">
                  {row.label}
                </span>
                <span className="text-[12.5px] font-semibold text-[#635BFF] text-right">
                  {row.note}
                </span>
              </div>
            ))}
          </div>
        );

      case 'monthly-bookkeeping':
        return (
          <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 space-y-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#48D6A0]">
                Certified QuickBooks ProAdvisor
              </span>
              <BookOpen className="w-4 h-4 text-[#8C96FF]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                <p className="text-[12px] text-[#8C96FF]">Monthly cycle</p>
                <p className="mt-1 text-[14px] font-semibold text-white">
                  Transactions recorded
                </p>
              </div>
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                <p className="text-[12px] text-[#48D6A0]">Monthly cycle</p>
                <p className="mt-1 text-[14px] font-semibold text-white">
                  Accounts reconciled
                </p>
              </div>
            </div>
          </div>
        );

      case 'monthly-reports':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#8C96FF]/35 bg-[#F4F1FF] p-4 space-y-3">
              <p className="font-display text-[14.5px] font-semibold text-[#171B38]">
                Profit &amp; Loss
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#635BFF] w-full" />
                <div className="h-2 rounded-full bg-[#8C96FF] w-4/5" />
                <div className="h-2 rounded-full bg-[#635BFF]/35 w-3/5" />
              </div>
            </div>
            <div className="rounded-xl border border-[#48D6A0]/45 bg-[#E8F8F1] p-4 space-y-3">
              <p className="font-display text-[14.5px] font-semibold text-[#171B38]">
                Balance Sheet
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#171B38] w-5/6" />
                <div className="h-2 rounded-full bg-[#48D6A0] w-full" />
                <div className="h-2 rounded-full bg-[#8C96FF] w-2/3" />
              </div>
            </div>
          </div>
        );

      case 'catch-up-clean-up':
        return (
          <div className="rounded-xl border border-[#E7E9F0] novera-gradient-lavender p-5 space-y-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#20243A] font-medium">Unrecorded or messy books</span>
              <span className="font-mono text-[12px] font-semibold text-[#635BFF]">Months / Years</span>
            </div>
            <div className="h-px bg-[#8C96FF]/35" />
            <div className="flex items-center justify-between text-[14px] font-semibold text-[#171B38]">
              <span>Brought up to date</span>
              <Layers className="w-4 h-4 text-[#0F7652]" aria-hidden="true" />
            </div>
          </div>
        );

      case 'year-end-books-for-tax':
        return (
          <div className="rounded-xl border border-[#E7E9F0] bg-[#FFF9F0] p-5 space-y-3">
            <div className="bg-white border border-[#E7E9F0] rounded-lg p-3.5">
              <p className="text-[12px] font-semibold text-[#635BFF]">Bookkeeping</p>
              <p className="mt-0.5 text-[14px] font-semibold text-[#171B38]">
                Clean year-end records
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-4 bg-[#48D6A0]" />
            </div>
            <div className="bg-[#171B38] rounded-lg p-3.5 text-white">
              <p className="text-[12px] font-semibold text-[#48D6A0]">Tax Preparation</p>
              <p className="mt-0.5 text-[14px] font-semibold text-white">
                Same CPA who files your returns
              </p>
            </div>
          </div>
        );

      case 'sales-tax-guidance-ecommerce':
        return (
          <div className="rounded-xl border border-[#E7E9F0] bg-[#E8F8F1]/65 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#0F7652]">
                U.S. E-Commerce Sales
              </span>
              <Building2 className="w-4 h-4 text-[#635BFF]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-[#E7E9F0] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#171B38]">
                  Registration duty
                </p>
                <p className="mt-1 text-[12px] text-[#626B80]">
                  State thresholds reviewed
                </p>
              </div>
              <div className="bg-white border border-[#E7E9F0] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#171B38]">
                  Registration help
                </p>
                <p className="mt-1 text-[12px] text-[#626B80]">
                  State filings supported
                </p>
              </div>
            </div>
          </div>
        );

      case 'expat-tax-returns':
        return (
          <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <div>
                <p className="font-mono text-[12px] text-[#48D6A0]">Form 1040</p>
                <p className="text-[14.5px] font-semibold text-white">
                  U.S. citizens &amp; green card holders abroad
                </p>
              </div>
              <Globe2 className="w-5 h-5 text-[#8C96FF]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#48D6A0]">
                  Foreign Earned Income Exclusion
                </p>
              </div>
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#8C96FF]">
                  Foreign Tax Credit
                </p>
              </div>
            </div>
          </div>
        );

      case 'foreign-account-reporting':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#8C96FF]/35 bg-[#F4F1FF] p-4">
              <p className="font-mono text-[12px] font-semibold text-[#635BFF]">FBAR</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#171B38]">
                Foreign Bank &amp; Financial Accounts
              </p>
            </div>
            <div className="rounded-xl border border-[#48D6A0]/45 bg-[#E8F8F1] p-4">
              <p className="font-mono text-[12px] font-semibold text-[#0F7652]">Form 8938</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#171B38]">
                Specified Foreign Financial Assets
              </p>
            </div>
          </div>
        );

      case 'foreign-company-reporting':
        return (
          <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-[#48D6A0]">Form 5471</span>
              <FileText className="w-4 h-4 text-[#8C96FF]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-white">
              U.S. persons who own shares in a company outside the U.S.
            </p>
          </div>
        );

      case 'catch-up-filing':
        return (
          <div className="rounded-xl border border-[#E7E9F0] bg-[#EEF3FF] p-5 space-y-3">
            <p className="text-[12.5px] font-semibold text-[#635BFF]">
              Earlier years brought current
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-[#E7E9F0] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#171B38]">
                  Prior tax returns
                </p>
              </div>
              <div className="bg-white border border-[#E7E9F0] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#171B38]">
                  Foreign account reports
                </p>
              </div>
            </div>
          </div>
        );

      case 'itin-application-support':
        return (
          <div className="rounded-xl border border-[#8C96FF]/35 novera-gradient-lavender p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] font-semibold text-[#635BFF]">ITIN Support</span>
              <ShieldCheck className="w-4 h-4 text-[#0F7652]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-[#171B38]">
              Prepared when a real filing requirement exists
            </p>
          </div>
        );

      case 'clean-up-missed-filings':
        return (
          <div className="rounded-xl border border-[#252B54] bg-[#171B38] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <span className="font-mono text-[12px] text-[#48D6A0]">
                Back Filings
              </span>
              <FileText className="w-4 h-4 text-[#8C96FF]" aria-hidden="true" />
            </div>
            <p className="text-[14px] font-medium text-[#E7E9F0]">
              Late Form 5472 and other filings for companies formed elsewhere and left unattended
            </p>
          </div>
        );

      case 'closing-a-company':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#E7E9F0] bg-[#FFF9F0] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#171B38]">
                Proper dissolution
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#635BFF]">Step 01</span>
            </div>
            <div className="rounded-xl border border-[#E7E9F0] bg-[#E8F8F1] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#171B38]">
                Final filings
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#0F7652]">Step 02</span>
            </div>
          </div>
        );

      case 'corporate-partnership-consulting':
      default:
        return (
          <div className="grid grid-cols-2 gap-3">
            {[
              'Entity structure',
              'Owner pay & distributions',
              'Tax planning',
              'IRS notices',
            ].map((topic, i) => (
              <div
                key={topic}
                className={`rounded-xl border p-4 flex items-start gap-2.5 ${
                  i % 2 === 0
                    ? 'border-[#8C96FF]/35 bg-[#F4F1FF]'
                    : 'border-[#48D6A0]/45 bg-[#E8F8F1]'
                }`}
              >
                <Scale
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    i % 2 === 0 ? 'text-[#635BFF]' : 'text-[#0F7652]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-semibold text-[#171B38]">
                  {topic}
                </span>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <motion.div
      {...motionProps}
      className="bg-white border border-[#E7E9F0] rounded-2xl p-6 sm:p-7 shadow-[0_16px_38px_-22px_rgba(23,27,56,0.2)]"
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E7E9F0]">
        <span className="text-[12.5px] font-semibold text-[#626B80]">
          {service.codeLabel}
        </span>
        <span className="text-[12.5px] text-[#635BFF] font-semibold">
          {service.stageLabel}
        </span>
      </div>
      {renderGraphic()}
    </motion.div>
  );
}
