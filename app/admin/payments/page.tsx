"use client";
import { useState } from "react";

const dummyPayments = [
  { id: "1", user: "user@email.com", name: "Ahmed K.", package: "Starter Pack", amount: 10, method: "Binance Pay", txid: "749071779-abc", status: "pending", date: "2026-06-29" },
  { id: "2", user: "fatima@email.com", name: "Fatima R.", package: "Popular Pack", amount: 100, method: "Easypaisa", txid: "EP789456", status: "pending", date: "2026-06-29" },
  { id: "3", user: "john@email.com", name: "John D.", package: "Contact Unlock", amount: 5, method: "Trust Wallet", txid: "0xdef456", status: "approved", date: "2026-06-28" },
];

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState(dummyPayments);
  const [filter, setFilter] = useState("all");
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

  const filtered = payments.filter(p => filter === "all" ? true : p.status === filter);

  const handleApprove = (id: string) => {
    setPayments(payments.map(p => p.id === id ? { ...p, status: "approved" } : p));
    setSelectedPayment(null);
  };

  const handleReject = (id: string) => {
    setPayments(payments.map(p => p.id === id ? { ...p, status: "rejected" } : p));
    setSelectedPayment(null);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="font-display text-3xl font-bold text-white mb-2">Payment Verification</h1>
      <p className="text-white/50 mb-6">Review and approve payment submissions</p>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {["all", "pending", "approved", "rejected"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl font-medium capitalize transition-all whitespace-nowrap ${filter === f ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900" : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"}`}>
            {f} ({f === "all" ? payments.length : payments.filter(p => p.status === f).length})
          </button>
        ))}
      </div>

      <div className="card-3d overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                {["User", "Package", "Amount", "Method", "TXID", "Status", "Actions"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-sm font-semibold text-white/70">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition">
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{p.name}</div>
                    <div className="text-sm text-white/40">{p.user}</div>
                  </td>
                  <td className="px-4 py-3 text-white/70">{p.package}</td>
                  <td className="px-4 py-3 font-bold text-amber-400">${p.amount}</td>
                  <td className="px-4 py-3 text-white/70">{p.method}</td>
                  <td className="px-4 py-3 font-mono text-sm text-white/50">{p.txid}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.status === "approved" ? "bg-emerald-400/20 text-emerald-400" : p.status === "rejected" ? "bg-red-400/20 text-red-400" : "bg-amber-400/20 text-amber-400"}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {p.status === "pending" && (
                      <button onClick={() => setSelectedPayment(p)} className="bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 px-3 py-1 rounded-lg text-sm font-bold hover:shadow-lg hover:shadow-amber-500/40 transition">Review</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-white/30">No payments found</div>}
      </div>

      {selectedPayment && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-3d max-w-lg w-full p-6">
            <h2 className="text-xl font-bold text-white mb-4">Review Payment</h2>
            <div className="space-y-3 mb-6">
              <p className="text-white/70"><strong className="text-white">User:</strong> {selectedPayment.name} ({selectedPayment.user})</p>
              <p className="text-white/70"><strong className="text-white">Package:</strong> {selectedPayment.package}</p>
              <p className="text-white/70"><strong className="text-white">Amount:</strong> <span className="text-amber-400 font-bold">${selectedPayment.amount}</span></p>
              <p className="text-white/70"><strong className="text-white">Method:</strong> {selectedPayment.method}</p>
              <p className="text-white/70"><strong className="text-white">TXID:</strong> <code className="bg-white/5 px-2 py-1 rounded text-amber-400">{selectedPayment.txid}</code></p>
              <div className="card-3d border-white/10 p-4 text-center">
                <p className="text-white/40 text-sm mb-2">Payment Screenshot</p>
                <div className="bg-white/5 border-2 border-dashed border-white/10 rounded-xl h-40 flex items-center justify-center text-white/20">[Screenshot Preview]</div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setSelectedPayment(null)} className="flex-1 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition">Cancel</button>
              <button onClick={() => handleReject(selectedPayment.id)} className="flex-1 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/30 transition">Reject</button>
              <button onClick={() => handleApprove(selectedPayment.id)} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-600 text-slate-900 font-bold hover:shadow-lg hover:shadow-emerald-500/40 transition">Approve</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
