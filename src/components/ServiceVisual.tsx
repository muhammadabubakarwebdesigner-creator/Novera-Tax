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
  const renderGraphic = () => {
    switch (service.slug) {
      case 'structure-consultation':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-4">
                <p className="font-mono text-[11px] text-[#064E3B] font-semibold">Entity Option</p>
                <p className="mt-1 font-display text-[17px] font-semibold text-[#073B32]">LLC</p>
              </div>
              <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-4">
                <p className="font-mono text-[11px] text-[#8D6E32] font-semibold">Entity Option</p>
                <p className="mt-1 font-display text-[17px] font-semibold text-[#073B32]">
                  Corporation
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-[#E2DBD0] bg-[#FAF7F0] p-4">
              <p className="text-[12px] font-semibold text-[#68756D] mb-2.5">
                State fit review
              </p>
              <div className="grid grid-cols-3 gap-2">
                {['Wyoming', 'Delaware', 'Texas'].map((state) => (
                  <div
                    key={state}
                    className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg px-3 py-2 text-center text-[13px] font-semibold text-[#073B32]"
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
              {num: '01', title: 'Articles', sub: 'Filed with the state', tone: 'text-[#064E3B]', bg: 'bg-[#E6F0E9]'},
              {num: '02', title: 'Registered agent', sub: 'Arranged for state notices', tone: 'text-[#8D6E32]', bg: 'bg-[#F3EBDD]'},
              {num: '03', title: 'Operating agreement', sub: 'Prepared for the company', tone: 'text-[#064E3B]', bg: 'bg-[#FAF7F0]'},
            ].map((doc) => (
              <div
                key={doc.num}
                className={`flex items-center gap-4 rounded-xl border border-[#E2DBD0] p-4 ${doc.bg}`}
              >
                <span className={`font-mono text-[12px] tabular-nums font-semibold ${doc.tone}`}>
                  {doc.num}
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold text-[#073B32]">
                    {doc.title}
                  </p>
                  <p className="text-[13px] text-[#68756D]">{doc.sub}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'ein-from-the-irs':
        return (
          <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 space-y-4 text-[#FAF7F0]">
            <div className="flex items-center justify-between border-b border-[#D6B36A]/25 pb-3.5">
              <div>
                <p className="font-mono text-[11px] text-[#D6B36A]">IRS Federal Tax ID</p>
                <p className="mt-0.5 font-display text-[17px] font-semibold text-[#FAF7F0]">
                  Employer Identification Number
                </p>
              </div>
              <Landmark className="w-5 h-5 text-[#D6B36A]" aria-hidden="true" />
            </div>
            <div className="rounded-lg bg-[#064E3B] border border-[#D6B36A]/30 p-4 flex items-center justify-between">
              <span className="text-[13.5px] text-[#E6F0E9]">Owner profile</span>
              <span className="text-[13.5px] font-semibold text-[#10B981]">
                No U.S. Social Security number
              </span>
            </div>
          </div>
        );

      case 'getting-paid-guidance':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-4">
                <Landmark className="w-4 h-4 text-[#064E3B] mb-2" aria-hidden="true" />
                <p className="font-display text-[14.5px] font-semibold text-[#073B32]">
                  U.S. banks
                </p>
                <p className="mt-1 text-[12.5px] text-[#68756D]">
                  Foreign owner questions
                </p>
              </div>
              <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-4">
                <ReceiptText className="w-4 h-4 text-[#8D6E32] mb-2" aria-hidden="true" />
                <p className="font-display text-[14.5px] font-semibold text-[#073B32]">
                  Payment processors
                </p>
                <p className="mt-1 text-[12.5px] text-[#68756D]">
                  Onboarding review
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-[#073B32] border border-[#D6B36A]/35 p-4 flex items-center gap-3 text-[#FAF7F0]">
              <FolderCheck className="w-4 h-4 text-[#D6B36A] shrink-0" aria-hidden="true" />
              <p className="text-[13.5px] font-medium">
                Documents prepared in advance for foreign owners
              </p>
            </div>
          </div>
        );

      case 'form-5472-pro-forma-1120':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 text-[#FAF7F0]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[12px] text-[#D6B36A] font-medium">
                  IRS Annual Filing Pair
                </span>
                <ShieldCheck className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#D6B36A]">Form 5472</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#FAF7F0]">
                    Information Return
                  </p>
                </div>
                <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3.5">
                  <p className="font-mono text-[12px] text-[#10B981]">Form 1120</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#FAF7F0]">
                    Pro Forma Cover
                  </p>
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#68756D] px-1">
              Foreign-owned single-member LLCs · Prepared and filed by a CPA
            </p>
          </div>
        );

      case 'state-compliance':
        return (
          <div className="space-y-3">
            {[
              {item: 'Annual reports', bg: 'bg-[#E6F0E9]'},
              {item: 'Franchise tax filings', bg: 'bg-[#FAF7F0]'},
              {item: 'Registered agent renewal', bg: 'bg-[#F3EBDD]'},
            ].map((row, idx) => (
              <div
                key={row.item}
                className={`flex items-center justify-between rounded-xl border border-[#E2DBD0] px-4 py-3.5 ${row.bg}`}
              >
                <span className="text-[14px] font-semibold text-[#073B32]">{row.item}</span>
                <span className="font-mono text-[11.5px] font-semibold text-[#8D6E32]">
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
                {form: 'Form 1120', entity: 'C Corp', bg: 'bg-[#E6F0E9]', color: 'text-[#064E3B]'},
                {form: 'Form 1120-S', entity: 'S Corp', bg: 'bg-[#FAF7F0]', color: 'text-[#064E3B]'},
                {form: 'Form 1065', entity: 'Partnership / Multi-LLC', bg: 'bg-[#F3EBDD]', color: 'text-[#8D6E32]'},
              ].map((card) => (
                <div
                  key={card.form}
                  className={`rounded-xl border border-[#E2DBD0] p-3.5 ${card.bg}`}
                >
                  <p className={`font-mono text-[11.5px] font-semibold ${card.color}`}>{card.form}</p>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#073B32] leading-snug">
                    {card.entity}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#073B32] border border-[#D6B36A]/35 p-4 flex items-center justify-between text-[#FAF7F0]">
              <span className="text-[13.5px] font-semibold text-[#D6B36A]">
                Owner Schedules K-1
              </span>
              <span className="text-[12.5px] text-[#E6F0E9]/85">
                &amp; owner returns where required
              </span>
            </div>
          </div>
        );

      case 'quickbooks-online-setup':
        return (
          <div className="space-y-3">
            {[
              {label: 'Company file', note: 'Configured for your U.S. entity', bg: 'bg-[#E6F0E9]'},
              {label: 'Chart of accounts', note: 'Structured from day one', bg: 'bg-[#FAF7F0]'},
              {label: 'Bank & payment-processor feeds', note: 'Connected cleanly', bg: 'bg-[#F3EBDD]'},
            ].map((row) => (
              <div
                key={row.label}
                className={`rounded-xl border border-[#E2DBD0] p-4 flex items-center justify-between gap-3 ${row.bg}`}
              >
                <span className="text-[14px] font-semibold text-[#073B32]">
                  {row.label}
                </span>
                <span className="text-[12.5px] font-semibold text-[#064E3B] text-right">
                  {row.note}
                </span>
              </div>
            ))}
          </div>
        );

      case 'monthly-bookkeeping':
        return (
          <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 space-y-4 text-[#FAF7F0]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#D6B36A]">
                Certified QuickBooks ProAdvisor
              </span>
              <BookOpen className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3.5">
                <p className="text-[12px] text-[#E6F0E9]/80">Monthly cycle</p>
                <p className="mt-1 text-[14px] font-semibold text-[#FAF7F0]">
                  Transactions recorded
                </p>
              </div>
              <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3.5">
                <p className="text-[12px] text-[#D6B36A]">Monthly cycle</p>
                <p className="mt-1 text-[14px] font-semibold text-[#FAF7F0]">
                  Accounts reconciled
                </p>
              </div>
            </div>
          </div>
        );

      case 'monthly-reports':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-4 space-y-3">
              <p className="font-display text-[15px] font-semibold text-[#073B32]">
                Profit &amp; Loss
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#064E3B] w-full" />
                <div className="h-2 rounded-full bg-[#064E3B]/60 w-4/5" />
                <div className="h-2 rounded-full bg-[#064E3B]/30 w-3/5" />
              </div>
            </div>
            <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-4 space-y-3">
              <p className="font-display text-[15px] font-semibold text-[#073B32]">
                Balance Sheet
              </p>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-[#073B32] w-5/6" />
                <div className="h-2 rounded-full bg-[#D6B36A] w-full" />
                <div className="h-2 rounded-full bg-[#D6B36A]/55 w-2/3" />
              </div>
            </div>
          </div>
        );

      case 'catch-up-clean-up':
        return (
          <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-5 space-y-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#202923] font-medium">Unrecorded or messy books</span>
              <span className="font-mono text-[12px] font-semibold text-[#8D6E32]">Months / Years</span>
            </div>
            <div className="h-px bg-[#D3E0D7]" />
            <div className="flex items-center justify-between text-[14px] font-semibold text-[#073B32]">
              <span>Brought up to date</span>
              <Layers className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
            </div>
          </div>
        );

      case 'year-end-books-for-tax':
        return (
          <div className="rounded-xl border border-[#E2DBD0] bg-[#FAF7F0] p-5 space-y-3">
            <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg p-3.5">
              <p className="text-[12px] font-semibold text-[#8D6E32]">Bookkeeping</p>
              <p className="mt-0.5 text-[14px] font-semibold text-[#073B32]">
                Clean year-end records
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-4 bg-[#D6B36A]" />
            </div>
            <div className="bg-[#073B32] rounded-lg p-3.5 text-[#FAF7F0]">
              <p className="text-[12px] font-semibold text-[#D6B36A]">Tax Preparation</p>
              <p className="mt-0.5 text-[14px] font-semibold text-[#FAF7F0]">
                Same CPA who files your returns
              </p>
            </div>
          </div>
        );

      case 'sales-tax-guidance-ecommerce':
        return (
          <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#064E3B]">
                U.S. E-Commerce Sales
              </span>
              <Building2 className="w-4 h-4 text-[#8D6E32]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#073B32]">
                  Registration duty
                </p>
                <p className="mt-1 text-[12px] text-[#68756D]">
                  State thresholds reviewed
                </p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg p-3.5">
                <p className="text-[13.5px] font-semibold text-[#073B32]">
                  Registration help
                </p>
                <p className="mt-1 text-[12px] text-[#68756D]">
                  State filings supported
                </p>
              </div>
            </div>
          </div>
        );

      case 'expat-tax-returns':
        return (
          <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 space-y-3 text-[#FAF7F0]">
            <div className="flex items-center justify-between border-b border-[#D6B36A]/25 pb-3">
              <div>
                <p className="font-mono text-[12px] text-[#D6B36A]">Form 1040</p>
                <p className="text-[14.5px] font-semibold text-[#FAF7F0]">
                  U.S. citizens &amp; green card holders abroad
                </p>
              </div>
              <Globe2 className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#10B981]">
                  Foreign Earned Income Exclusion
                </p>
              </div>
              <div className="bg-[#064E3B] border border-[#D6B36A]/30 rounded-lg p-3">
                <p className="text-[13px] font-medium text-[#FAF7F0]">
                  Foreign Tax Credit
                </p>
              </div>
            </div>
          </div>
        );

      case 'foreign-account-reporting':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-4">
              <p className="font-mono text-[12px] font-semibold text-[#064E3B]">FBAR</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#073B32]">
                Foreign Bank &amp; Financial Accounts
              </p>
            </div>
            <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-4">
              <p className="font-mono text-[12px] font-semibold text-[#8D6E32]">Form 8938</p>
              <p className="mt-1.5 text-[14px] font-semibold text-[#073B32]">
                Specified Foreign Financial Assets
              </p>
            </div>
          </div>
        );

      case 'foreign-company-reporting':
        return (
          <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 space-y-3 text-[#FAF7F0]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-[#D6B36A]">Form 5471</span>
              <FileText className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-[#FAF7F0]">
              U.S. persons who own shares in a company outside the U.S.
            </p>
          </div>
        );

      case 'catch-up-filing':
        return (
          <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-5 space-y-3">
            <p className="text-[12.5px] font-semibold text-[#064E3B]">
              Earlier years brought current
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#073B32]">
                  Prior tax returns
                </p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-lg p-3.5">
                <p className="text-[14px] font-semibold text-[#073B32]">
                  Foreign account reports
                </p>
              </div>
            </div>
          </div>
        );

      case 'itin-application-support':
        return (
          <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] font-semibold text-[#8D6E32]">ITIN Support</span>
              <ShieldCheck className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
            </div>
            <p className="text-[14.5px] font-semibold text-[#073B32]">
              Prepared when a real filing requirement exists
            </p>
          </div>
        );

      case 'clean-up-missed-filings':
        return (
          <div className="rounded-xl border border-[#D6B36A]/35 bg-[#073B32] p-5 space-y-3 text-[#FAF7F0]">
            <div className="flex items-center justify-between border-b border-[#D6B36A]/25 pb-3">
              <span className="font-mono text-[12px] text-[#D6B36A]">
                Back Filings
              </span>
              <FileText className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            </div>
            <p className="text-[14px] font-medium text-[#E6F0E9]">
              Late Form 5472 and other filings for companies formed elsewhere and left unattended
            </p>
          </div>
        );

      case 'closing-a-company':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#D3E0D7] bg-[#E6F0E9] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#073B32]">
                Proper dissolution
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#064E3B]">Step 01</span>
            </div>
            <div className="rounded-xl border border-[#E2DBD0] bg-[#F3EBDD] p-4 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#073B32]">
                Final filings
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-[#8D6E32]">Step 02</span>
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
                    ? 'bg-[#E6F0E9] border-[#D3E0D7]'
                    : 'bg-[#F3EBDD] border-[#E2DBD0]'
                }`}
              >
                <Scale
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    i % 2 === 0 ? 'text-[#064E3B]' : 'text-[#8D6E32]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-semibold text-[#073B32]">
                  {topic}
                </span>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#D6B36A]/45 rounded-2xl p-6 sm:p-7 shadow-[0_20px_44px_-24px_rgba(7,59,50,0.2)]">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2DBD0]">
        <span className="text-[12.5px] font-semibold text-[#68756D]">
          {service.codeLabel}
        </span>
        <span className="text-[12.5px] text-[#8D6E32] font-semibold">
          {service.stageLabel}
        </span>
      </div>
      {renderGraphic()}
    </div>
  );
}
