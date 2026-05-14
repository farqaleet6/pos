import React from 'react';

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
      <span>{label}</span>
      <strong className="text-slate-50">{value}</strong>
    </div>
  );
}

function Receipt({ subtotal, appliedDiscount, taxAmount, grandTotal, change, formatCurrency, onPrintReceipt }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="grid gap-3">
        <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
        <SummaryRow label="Discount" value={formatCurrency(appliedDiscount)} />
        <SummaryRow label="Tax" value={formatCurrency(taxAmount)} />
        <SummaryRow label="Total" value={formatCurrency(grandTotal)} />
        <SummaryRow label="Change" value={formatCurrency(change)} />
        <button
          type="button"
          onClick={onPrintReceipt}
          className="rounded-[28px] bg-orange-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-orange-400"
        >
          Print Receipt
        </button>
      </div>
    </div>
  );
}

export default Receipt;
