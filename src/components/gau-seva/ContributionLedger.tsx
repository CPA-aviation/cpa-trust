import { FileCheck2, FileText } from "lucide-react";
import type { ContributionRecord } from "@/data/gau-seva";

interface ContributionLedgerProps {
  records: readonly ContributionRecord[];
}

/**
 * Reusable, data-driven ledger for verified financial contributions.
 * Remains intentionally hidden when `records` is empty so no placeholder
 * amounts, dates, or receipts are ever displayed.
 */
export function ContributionLedger({ records }: ContributionLedgerProps) {
  if (records.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 overflow-hidden rounded-[var(--radius-panel)] border border-[#d6c7a8]/60 bg-white shadow-[var(--shadow-soft)]">
      <div className="border-b border-border-subtle bg-[#faf7f0] px-6 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b7223]">
          Verified Contribution Records
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle text-xs font-semibold uppercase tracking-[0.12em] text-text-subtle">
              <th className="px-6 py-3.5">Contribution Date</th>
              <th className="px-6 py-3.5">Financial Year</th>
              <th className="px-6 py-3.5">Amount</th>
              <th className="px-6 py-3.5">Purpose</th>
              <th className="px-6 py-3.5">Acknowledgement &amp; Documents</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-text-secondary">
            {records.map((record) => (
              <tr key={record.id} className="hover:bg-[#faf7f0]/60">
                <td className="whitespace-nowrap px-6 py-4 font-medium text-text-primary">
                  {record.contributionDate}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  {record.financialYear}
                </td>
                <td className="whitespace-nowrap px-6 py-4 font-semibold text-[#0d2140]">
                  {record.amount}
                </td>
                <td className="px-6 py-4">{record.purpose}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {record.acknowledgementReceiptUrl ? (
                      <a
                        href={record.acknowledgementReceiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#184385] underline underline-offset-4 hover:text-[#0d2140]"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Receipt</span>
                      </a>
                    ) : null}
                    {record.supportingDocuments?.map((doc) => (
                      <a
                        key={doc.url}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary underline underline-offset-4 hover:text-[#0d2140]"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{doc.label}</span>
                      </a>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
