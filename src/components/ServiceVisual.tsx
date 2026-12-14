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
              <div className="rounded-xl border border-[#14B8A6]/35 bg-[#E6F7F4]/70 p-4">
                <p className="font-mono text-[11px] text-[#0A7B70] font-medium">Entity Option</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#0E1F3D]">LLC</p>
              </div>
              <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF]/80 p-4">
                <p className="font-mono text-[11px] text-[#1D4ED8] font-medium">Entity Option</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-[#0E1F3D]">
                  Corporation
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-4">
              <p className="text-[12px] font-semibold text-[#526277] mb-2.5">
                State fit review
              </p>
              <div className="grid grid-cols-3 gap-2">
                {['Wyoming', 'Delaware', 'Texas'].map((state) => (
                  <div
                    key={state}
                    className="bg-white border border-[#DCE4EE] rounded-lg px-3 py-2 text-center text-[13px] font-semibold text-[#0E1F3D]"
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
              {num: '01', title: 'Articles', sub: 'Filed with the state', tone: 'text-[#0A7B70]'},
              {num: '02', title: 'Registered agent', sub: 'Arranged for state notices', tone: 'text-[#1D4ED8]'},
              {num: '03', title: 'Operating agreement', sub: 'Prepared for the company', tone: 'text-[#0A7B70]'},
            ].map((doc) => (
              <div
                key={doc.num}
                className="flex items-center gap-4 rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-4"
              >
                <span className={`font-mono text-[12px] tabular-nums font-semibold ${doc.tone}`}>
                  {doc.num}
                </span>
                <div>
                  <p className="font-display text-[14.5px] font-semibold text-[#0E1F3D]">
                    {doc.title}
                  </p>
                  <p className="text-[13px] text-[#526277]">{doc.sub}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'ein-from-the-irs':
        return (
          <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 space-y-4 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
              <div>
                <p className="font-mono text-[11px] text-[#5EEAD4]">IRS Federal Tax ID</p>
                <p className="mt-0.5 font-display text-[16px] font-semibold text-white">
                  Employer Identification Number
                </p>
              </div>
              <Landmark className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
            </div>
            <div className="rounded-lg bg-white/[0.07] border border-white/15 p-4 flex items-center justify-between">
              <span className="text-[13.5px] text-[#CBD5E1]">Owner profile</span>
              <span className="text-[13.5px] font-semibold text-[#5EEAD4]">
                No U.S. Social Security number
              </span>
            </div>
          </div>
        );

      case 'getting-paid-guidance':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#DCE4EE] bg-[#EFF6FF]/65 p-4">
                <Landmark className="w-4 h-4 text-[#1D4ED8] mb-2" aria-hidden="true" />
                <p className="font-display text-[14px] font-semibold text-[#0E1F3D]">
                  U.S. banks
                </p>
                <p className="mt-1 text-[12.5px] text-[#526277]">
                  Foreign owner questions
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4EE] bg-[#E6F7F4]/65 p-4">
                <ReceiptText className="w-4 h-4 text-[#0A7B70] mb-2" aria-hidden="true" />
                <p className="font-display text-[14px] font-semibold text-[#0E1F3D]">
                  Payment processors
                </p>
                <p className="mt-1 text-[12.5px] text-[#526277]">
                  Onboarding review
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-[#0A7B70]/30 bg-[#0E1F3D] p-4 flex items-center gap-3 text-white">
              <FolderCheck className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
              <p className="text-[13.5px] font-medium">
                Documents prepared in advance for foreign owners
              </p>
            </div>
          </div>
        );

      case 'form-5472-pro-forma-1120':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 text-white">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[12px] text-[#5EEAD4] font-medium">
                  IRS Annual Filing Pair
                </span>
                <ShieldCheck className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#93C5FD]">Form 5472</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-white">
                    Information Return
                  </p>
                </div>
                <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#5EEAD4]">Form 1120</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-white">
                    Pro Forma Cover
                  </p>
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#526277] px-1">
              Foreign-owned single-member LLCs · Prepared and filed by a CPA
            </p>
          </div>
        );

      case 'state-compliance':
        return (
          <div className="space-y-3">
            {[
              'Annual reports',
              'Franchise tax filings',
              'Registered agent renewal',
            ].map((item, idx) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] px-4 py-3.5"
              >
                <span className="text-[14px] font-semibold text-[#0E1F3D]">{item}</span>
                <span className="font-mono text-[11.5px] font-medium text-[#0A7B70]">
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
                {form: 'Form 1120', entity: 'C Corp', bg: 'bg-[#E6F7F4]/70 border-[#14B8A6]/35', color: 'text-[#0A7B70]'},
                {form: 'Form 1120-S', entity: 'S Corp', bg: 'bg-[#EFF6FF]/75 border-[#2563EB]/25', color: 'text-[#1D4ED8]'},
                {form: 'Form 1065', entity: 'Partnership / Multi-LLC', bg: 'bg-[#F6F9FC] border-[#DCE4EE]', color: 'text-[#0E1F3D]'},
              ].map((card) => (
                <div
                  key={card.form}
                  className={`rounded-xl border p-3.5 ${card.bg}`}
                >
                  <p className={`font-mono text-[11.5px] font-semibold ${card.color}`}>{card.form}</p>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#0E1F3D] leading-snug">
                    {card.entity}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#DCE4EE] bg-[#0E1F3D] p-4 flex items-center justify-between text-white">
              <span className="text-[13.5px] font-semibold text-[#5EEAD4]">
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
              {label: 'Company file', note: 'Configured for your U.S. entity'},
              {label: 'Chart of accounts', note: 'Structured from day one'},
              {label: 'Bank & payment-processor feeds', note: 'Connected cleanly'},
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-4 flex items-center justify-between gap-3"
              >
                <span className="text-[14px] font-semibold text-[#0E1F3D]">
                  {row.label}
                </span>
                <span className="text-[12.5px] font-medium text-[#0A7B70] text-right">
                  {row.note}
                </span>
              </div>
            ))}
          </div>
        );

      case 'monthly-bookkeeping':
        return (
          <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 space-y-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#5EEAD4]">
                Certified QuickBooks ProAdvisor
              </span>
              <BookOpen className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                <p className="text-[12px] text-[#93C5FD]">Monthly cycle</p>
                <p className="mt-1 text-[14px] font-semibold text-white">
                  Transactions recorded
                </p>
              </div>
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3.5">
                <p className="text-[12px] text-[#5EEAD4]">Monthly cycle</p>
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
            <div className="rounded-xl border border-[#14B8A6]/35 bg-[#E6F7F4]/50 p-4 space-y-3">
              <p className="font-display text-[14.5px] font-semibold text-[#0E1F3D]">
                Profit &amp; Loss
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#0A7B70]/35 w-full" />
                <div className="h-2 rounded-full bg-[#14B8A6] w-4/5" />
                <div className="h-2 rounded-full bg-[#0A7B70]/35 w-3/5" />
              </div>
            </div>
            <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF]/60 p-4 space-y-3">
              <p className="font-display text-[14.5px] font-semibold text-[#0E1F3D]">
                Balance Sheet
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#1D4ED8] w-5/6" />
                <div className="h-2 rounded-full bg-[#2563EB]/30 w-full" />
                <div className="h-2 rounded-full bg-[#14B8A6] w-2/3" />
              </div>
            </div>
          </div>
        );

      case 'catch-up-clean-up':
        return (
          <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-5 space-y-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#526277]">Unrecorded or messy books</span>
              <span className="font-mono text-[12px] font-semibold text-[#1D4ED8]">Months / Years</span>
            </div>
            <div className="h-px bg-[#DCE4EE]" />
            <div className="flex items-center justify-between text-[14px] font-semibold text-[#0E1F3D]">
              <span>Brought up to date</span>
              <Layers className="w-4 h-4 text-[#0A7B70]" aria-hidden="true" />
            </div>
          </div>
        );

      case 'year-end-books-for-tax':
        return (
          <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-5 space-y-3">
            <div className="bg-white border border-[#DCE4EE] rounded-lg p-3.5">
              <p className="text-[12px] font-medium text-[#1D4ED8]">Bookkeeping</p>
              <p className="mt-0.5 text-[14px] font-semibold text-[#0E1F3D]">
                Clean year-end records
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-4 bg-[#14B8A6]" />
            </div>
            <div className="bg-[#0E1F3D] border border-[#1E3A66] rounded-lg p-3.5 text-white">
              <p className="text-[12px] font-medium text-[#5EEAD4]">Tax Preparation</p>
              <p className="mt-0.5 text-[14px] font-semibold text-white">
                Same CPA who files your returns
              </p>
            </div>
          </div>
        );

      case 'sales-tax-guidance-ecommerce':
        return (
          <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#0A7B70]">
                U.S. E-Commerce Sales
              </span>
              <Building2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-[#DCE4EE] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#0E1F3D]">
                  Registration duty
                </p>
                <p className="mt-1 text-[12px] text-[#526277]">
                  State thresholds reviewed
                </p>
              </div>
              <div className="bg-white border border-[#DCE4EE] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#0E1F3D]">
                  Registration help
                </p>
                <p className="mt-1 text-[12px] text-[#526277]">
                  State filings supported
                </p>
              </div>
            </div>
          </div>
        );

      case 'expat-tax-returns':
        return (
          <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <div>
                <p className="font-mono text-[12px] text-[#5EEAD4]">Form 1040</p>
                <p className="text-[14.5px] font-semibold text-white">
                  U.S. citizens &amp; green card holders abroad
                </p>
              </div>
              <Globe2 className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#5EEAD4]">
                  Foreign Earned Income Exclusion
                </p>
              </div>
              <div className="bg-white/[0.07] border border-white/15 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#93C5FD]">
                  Foreign Tax Credit
                </p>
              </div>
            </div>
          </div>
        );

      case 'foreign-account-reporting':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#14B8A6]/35 bg-[#E6F7F4]/65 p-4">
              <p className="font-mono text-[12px] font-semibold text-[#0A7B70]">FBAR</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#0E1F3D]">
                Foreign Bank &amp; Financial Accounts
              </p>
            </div>
            <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF]/75 p-4">
              <p className="font-mono text-[12px] font-semibold text-[#1D4ED8]">Form 8938</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#0E1F3D]">
                Specified Foreign Financial Assets
              </p>
            </div>
          </div>
        );

      case 'foreign-company-reporting':
        return (
          <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-[#5EEAD4]">Form 5471</span>
              <FileText className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-white">
              U.S. persons who own shares in a company outside the U.S.
            </p>
          </div>
        );

      case 'catch-up-filing':
        return (
          <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-5 space-y-3">
            <p className="text-[12.5px] font-semibold text-[#0A7B70]">
              Earlier years brought current
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-[#DCE4EE] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#0E1F3D]">
                  Prior tax returns
                </p>
              </div>
              <div className="bg-white border border-[#DCE4EE] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#0E1F3D]">
                  Foreign account reports
                </p>
              </div>
            </div>
          </div>
        );

      case 'itin-application-support':
        return (
          <div className="rounded-xl border border-[#DCE4EE] bg-[#EFF6FF]/65 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] font-semibold text-[#1D4ED8]">ITIN Support</span>
              <ShieldCheck className="w-4 h-4 text-[#0A7B70]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-[#0E1F3D]">
              Prepared when a real filing requirement exists
            </p>
          </div>
        );

      case 'clean-up-missed-filings':
        return (
          <div className="rounded-xl border border-[#1E3A66] bg-[#0E1F3D] p-5 space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <span className="font-mono text-[12px] text-[#5EEAD4]">
                Back Filings
              </span>
              <FileText className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
            </div>
            <p className="text-[14px] font-medium text-[#E2E8F0]">
              Late Form 5472 and other filings for companies formed elsewhere and left unattended
            </p>
          </div>
        );

      case 'closing-a-company':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#0E1F3D]">
                Proper dissolution
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#0A7B70]">Step 01</span>
            </div>
            <div className="rounded-xl border border-[#DCE4EE] bg-[#F6F9FC] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#0E1F3D]">
                Final filings
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#1D4ED8]">Step 02</span>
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
                    ? 'border-[#14B8A6]/35 bg-[#E6F7F4]/60'
                    : 'border-[#2563EB]/25 bg-[#EFF6FF]/65'
                }`}
              >
                <Scale
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    i % 2 === 0 ? 'text-[#0A7B70]' : 'text-[#1D4ED8]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-semibold text-[#0E1F3D]">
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
      className="bg-white border border-[#DCE4EE] rounded-2xl p-6 sm:p-7 shadow-[0_14px_34px_-22px_rgba(14,31,61,0.18)]"
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#DCE4EE]">
        <span className="text-[12.5px] font-semibold text-[#526277]">
          {service.codeLabel}
        </span>
        <span className="text-[12.5px] text-[#0A7B70] font-semibold">
          {service.stageLabel}
        </span>
      </div>
      {renderGraphic()}
    </motion.div>
  );
}
